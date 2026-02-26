/**
 * Auth HTTP request handlers.
 * Delegates to authService and sets refresh token cookie for the client.
 */

import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import * as authService from "../services/authService";
import { env } from "../config/env";

const REFRESH_TOKEN_COOKIE = "refreshToken";
const COOKIE_MAX_AGE_DAYS = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

/**
 * Sends session JSON and sets refresh token in httpOnly cookie.
 */
function sendSession(res: Response, session: authService.AuthSession): void {
  res.cookie(REFRESH_TOKEN_COOKIE, session.refreshToken, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE_DAYS,
    path: "/api/v1"
  });
  res.status(200).json({
    success: true,
    data: {
      user: session.user,
      accessToken: session.accessToken
    }
  });
}

/**
 * POST /auth/register — create account and sign in.
 */
export async function register(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, email, password } = req.body as { name: string; email: string; password: string };
    const session = await authService.signup(name, email, password);
    sendSession(res, session);
  } catch (e) {
    next(e);
  }
}

/**
 * POST /auth/login — sign in with email and password.
 */
export async function login(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const session = await authService.login(email, password);
    sendSession(res, session);
  } catch (e) {
    next(e);
  }
}

/**
 * POST /auth/refresh — issue new access token using refresh token cookie.
 */
export async function refresh(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.cookies?.[REFRESH_TOKEN_COOKIE];
    if (!token) {
      res.status(401).json({ success: false, message: "Refresh token required" });
      return;
    }
    const session = await authService.refreshTokens(token);
    sendSession(res, session);
  } catch (e) {
    next(e);
  }
}

/**
 * POST /auth/logout — revoke refresh token and clear cookie.
 */
export async function logout(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.cookies?.[REFRESH_TOKEN_COOKIE];
    await authService.logout(token);
    res.clearCookie(REFRESH_TOKEN_COOKIE, { path: "/api/v1" });
    res.status(200).json({ success: true, message: "Logged out" });
  } catch (e) {
    next(e);
  }
}
