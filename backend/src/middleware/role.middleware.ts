import type {
  Request,
  Response,
  NextFunction,
} from "express";

import type {
  UserRole,
} from "../generated/prisma/client.js";

export const authorize = (...allowedRoles: UserRole[]) => {
  return (
    _req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const auth = res.locals.auth;

    if (!auth) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!allowedRoles.includes(auth.role)) {
      return res.status(403).json({
        success: false,
        message: "Insufficient permissions",
      });
    }

    next();
  };
};