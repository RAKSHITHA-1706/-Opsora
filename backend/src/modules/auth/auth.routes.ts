import { Router } from "express";

import {
  register,
  login,
} from "./auth.controller.js";

import {
  authenticate,
} from "../../middleware/auth.middleware.js";

import {
  authorize,
} from "../../middleware/role.middleware.js";

const router = Router();

// Public routes

router.post("/register", register);

router.post("/login", login);

// Protected profile route

router.get("/me", authenticate, (_req, res) => {
  res.setHeader("Cache-Control", "no-store");

  return res.status(200).json({
    success: true,
    message: "Authenticated user retrieved successfully",
    data: res.locals.auth,
  });
});

// Owner-only test route

router.get(
  "/owner-only",
  authenticate,
  authorize("OWNER"),
  (_req, res) => {
    return res.status(200).json({
      success: true,
      message: "Owner access granted",
    });
  }
);

export default router;