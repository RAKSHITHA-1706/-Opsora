import * as argon2 from "argon2";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

import prisma from "../../config/prisma.js";
import { env } from "../../config/env.js";

import type {
  RegisterInput,
  LoginInput,
} from "./auth.validation.js";

const hashOptions = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
} as const;

// Used to reduce timing differences for unknown accounts
const dummyHash = argon2.hash(
  randomUUID(),
  hashOptions
);

// ============================
// REGISTER USER
// ============================

export const registerUser = async (
  data: RegisterInput
) => {
  const { fullName, email, password } = data;

  const passwordHash = await argon2.hash(
    password,
    hashOptions
  );

  const result = await prisma.$transaction(
    async (tx) => {

      const user = await tx.user.create({
        data: {
          fullName,
          email,
          passwordHash,
        },

        select: {
          id: true,
          fullName: true,
          email: true,
          status: true,
          createdAt: true,
        },
      });

      const workspace = await tx.workspace.create({
        data: {
          name: `${fullName}'s Workspace`,
        },

        select: {
          id: true,
          name: true,
        },
      });

      const membership = await tx.membership.create({
        data: {
          userId: user.id,
          workspaceId: workspace.id,
          role: "OWNER",
        },

        select: {
          role: true,
        },
      });

      return {
        user,
        workspace,
        role: membership.role,
      };
    }
  );

  return result;
};

// ============================
// LOGIN USER
// ============================

export const loginUser = async (
  data: LoginInput
) => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({
    where: { email },

    include: {
      memberships: {
        where: {
          status: "ACTIVE",
        },

        include: {
          workspace: {
            select: {
              id: true,
              name: true,
            },
          },
        },

        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  // Verify password
  const passwordValid = await argon2.verify(
    user?.passwordHash ?? await dummyHash,
    password
  );

  if (
    !user ||
    !passwordValid ||
    user.status !== "ACTIVE"
  ) {
    return null;
  }

  const membership = user.memberships[0];

  if (!membership) {
    return null;
  }

  // Generate JWT access token
  const accessToken = jwt.sign(
    {
      workspaceId: membership.workspaceId,
      membershipId: membership.id,
    },
    env.JWT_SECRET,
    {
      algorithm: "HS256",
      subject: user.id,
      issuer: "opsora-api",
      audience: "opsora-web",
      expiresIn: "15m",
      jwtid: randomUUID(),
    }
  );

  // Update last login
  await prisma.user.update({
    where: {
      id: user.id,
    },

    data: {
      lastLoginAt: new Date(),
    },
  });

  return {
    accessToken,

    expiresIn: 900,

    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      status: user.status,
    },

    workspace: membership.workspace,

    role: membership.role,
  };
};