/**
 * Auth route definitions mounted at /api/v1/auth.
 */

import { Router } from "express";
import * as authController from "../controllers/authController";
import { registerValidation, loginValidation } from "../validation/authValidation";
import { runValidation } from "../middleware/validationMiddleware";

const router = Router();

router.post("/register", registerValidation, runValidation, authController.register);
router.post("/login", loginValidation, runValidation, authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);

export const authRoutes = router;
