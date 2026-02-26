/**
 * JWT signing and verification helpers.
 * Centralizing JWT logic here keeps secrets and expiry in one place.
 */

import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
  type: "access" | "refresh";
}

/**
 * Signs an access token with user id, email, and role.
 * Short-lived; clients send it in the Authorization header.
 */
export function signAccessToken(payload: Omit<JwtPayload, "type">): string {
  return jwt.sign(
    { ...payload, type: "access" },
    env.jwtAccessSecret,
    { expiresIn: env.accessTokenExpiresIn }
  );
}

/**
 * Signs a refresh token used to obtain new access tokens.
 * Long-lived; stored in httpOnly cookie and in DB for revocation.
 */
export function signRefreshToken(payload: Omit<JwtPayload, "type">): string {
  return jwt.sign(
    { ...payload, type: "refresh" },
    env.jwtRefreshSecret,
    { expiresIn: env.refreshTokenExpiresIn }
  );
}

/**
 * Verifies an access token and returns the payload.
 * Throws if token is invalid or expired.
 */
export function verifyAccessToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.jwtAccessSecret) as JwtPayload;
  if (decoded.type !== "access") throw new Error("Invalid token type");
  return decoded;
}

/**
 * Verifies a refresh token and returns the payload.
 */
export function verifyRefreshToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.jwtRefreshSecret) as JwtPayload;
  if (decoded.type !== "refresh") throw new Error("Invalid token type");
  return decoded;
}
