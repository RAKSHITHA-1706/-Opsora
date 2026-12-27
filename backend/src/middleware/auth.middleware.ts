import type {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";
import { z } from "zod";

import prisma from "../config/prisma.js";
import { env } from "../config/env.js";

const tokenSchema = z.object({
  sub: z.string().uuid(),
  workspaceId: z.string().uuid(),
  membershipId: z.string().uuid(),
  exp: z.number(),
});

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  // Check whether the token exists
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access token is required",
    });
  }

  const token = authHeader.slice(7).trim();

  let decoded: jwt.JwtPayload | string;

  // Verify JWT
  try {
    decoded = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: "opsora-api",
      audience: "opsora-web",
    });
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }

  // Validate token structure
  const validation = tokenSchema.safeParse(decoded);

  if (!validation.success) {
    return res.status(401).json({
      success: false,
      message: "Invalid access token",
    });
  }

  const payload = validation.data;

  try {
    // Verify current membership and account status
    const membership = await prisma.membership.findFirst({
      where: {
        id: payload.membershipId,
        userId: payload.sub,
        workspaceId: payload.workspaceId,
        status: "ACTIVE",

        user: {
          status: "ACTIVE",
        },
      },

      select: {
        id: true,
        role: true,

        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            status: true,
            lastLoginAt: true,
          },
        },

        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: "Workspace access denied",
      });
    }

    // Store authenticated user details
    res.locals.auth = {
      user: membership.user,
      workspace: membership.workspace,
      role: membership.role,
      membershipId: membership.id,
    };

    next();

  } catch {
    return res.status(500).json({
      success: false,
      message: "Unable to verify authentication",
    });
  }
};