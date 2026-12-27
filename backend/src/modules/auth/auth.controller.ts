import type {
  Request,
  Response,
} from "express";

import { Prisma } from "../../generated/prisma/client.js";

import {
  registerSchema,
  loginSchema,
} from "./auth.validation.js";

import {
  registerUser,
  loginUser,
} from "./auth.service.js";

// ============================
// REGISTER
// ============================

export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const validation = registerSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",

        errors: validation.error.issues.map(
          (issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })
        ),
      });
    }

    const result = await registerUser(
      validation.data
    );

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: result,
    });

  } catch (error) {

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    console.error("Registration failed");

    return res.status(500).json({
      success: false,
      message: "Unable to create account",
    });
  }
};

// ============================
// LOGIN
// ============================

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const validation = loginSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",

        errors: validation.error.issues.map(
          (issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })
        ),
      });
    }

    const result = await loginUser(
      validation.data
    );

    if (!result) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.setHeader("Cache-Control", "no-store");

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });

  } catch {
    console.error("Login failed");

    return res.status(500).json({
      success: false,
      message: "Unable to login",
    });
  }
};