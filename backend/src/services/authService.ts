/**
 * Authentication business logic.
 * Handles signup, login, token generation, refresh, and logout without touching HTTP.
 */

import { User, IUser } from "../models/User";
import { RefreshToken } from "../models/RefreshToken";
import { hashPassword } from "../utils/passwordUtils";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwtUtils";
import { AppError } from "../utils/AppError";
import { env } from "../config/env";

export interface AuthSession {
  user: { id: string; name: string; email: string; role: string };
  accessToken: string;
  refreshToken: string;
}

/**
 * Registers a new user and returns session tokens.
 * Throws if email is already taken.
 */
export async function signup(name: string, email: string, password: string): Promise<AuthSession> {
  const existing = await User.findOne({ email }).select("_id");
  if (existing) {
    throw new AppError("Email already registered", 400);
  }
  const passwordHash = await hashPassword(password);
  const user = await User.create({ name, email, passwordHash, role: "user" });
  return createSession(user);
}

/**
 * Authenticates a user by email and password and returns session tokens.
 */
export async function login(email: string, password: string): Promise<AuthSession> {
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password", 401);
  }
  return createSession(user);
}

/**
 * Issues new access and refresh tokens using a valid refresh token.
 * Old refresh token is revoked (rotation).
 */
export async function refreshTokens(refreshTokenValue: string): Promise<AuthSession> {
  const payload = verifyRefreshToken(refreshTokenValue);
  const stored = await RefreshToken.findOne({
    token: refreshTokenValue,
    user: payload.userId,
    revokedAt: { $exists: false }
  });
  if (!stored || stored.expiresAt < new Date()) {
    throw new AppError("Invalid or expired refresh token", 401);
  }
  await RefreshToken.updateOne({ _id: stored._id }, { revokedAt: new Date() });
  const user = await User.findById(payload.userId).orFail(() => new AppError("User not found", 401));
  return createSession(user);
}

/**
 * Revokes the given refresh token so it can no longer be used.
 */
export async function logout(refreshTokenValue: string | undefined): Promise<void> {
  if (!refreshTokenValue) return;
  await RefreshToken.updateOne(
    { token: refreshTokenValue },
    { $set: { revokedAt: new Date() } }
  );
}

/**
 * Builds session object and persists refresh token in DB.
 */
async function createSession(user: IUser): Promise<AuthSession> {
  const accessToken = signAccessToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role
  });
  const refreshToken = signRefreshToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role
  });
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 days
  await RefreshToken.create({
    user: user._id,
    token: refreshToken,
    expiresAt
  });
  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    },
    accessToken,
    refreshToken
  };
}
