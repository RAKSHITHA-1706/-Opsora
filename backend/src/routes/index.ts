import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes.js";

const router = Router();

// Health API
router.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "Opsora Backend API",
    status: "Running",
    version: "1.0.0",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Authentication APIs
router.use("/v1/auth", authRoutes);

export default router;