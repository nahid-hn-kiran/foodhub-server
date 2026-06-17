import { auth as betterAuth } from "../lib/auth/auth";
import { type NextFunction, type Request, type Response } from "express";

export enum Role {
  CUSTOMER = "CUSTOMER",
  PROVIDER = "PROVIDER",
  ADMIN = "ADMIN",
}

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        name: string;
        email: string;
        role: string;
        emailVerified: boolean;
      };
    }
  }
}

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const session = await betterAuth.api.getSession({
        headers: req.headers as any,
      });

      if (!session || !session.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      req.user = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
        emailVerified: session.user.emailVerified,
      };

      console.log("Authenticated User:", req.user);
      console.log("Allowed Roles for this route:", roles);

      // Verify if the user's role exists within the allowed roles array
      if (roles.length && !roles.includes(req.user.role as Role)) {
        return res
          .status(403)
          .json({ error: "Forbidden", message: "Unauthorized Access" });
      }

      next();
    } catch (error) {
      console.error("Authentication execution error:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  };
};

export default auth;
