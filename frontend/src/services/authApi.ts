/**
 * Auth API abstraction.
 * Encapsulating auth-related HTTP calls here keeps components clean and focused on UI concerns.
 */

import { apiClient } from "./apiClient";
import type { AuthUser } from "../context/AuthContext";

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
}

/**
 * `authApi` exposes methods that mirror backend auth endpoints.
 * Each function returns structured data instead of raw axios responses to keep callers simple.
 */
export const authApi = {
  /**
   * Calls the login endpoint and returns the authenticated session.
   */
  async login(email: string, password: string): Promise<AuthSession> {
    const res = await apiClient.post("/auth/login", { email, password });
    return res.data.data as AuthSession;
  },

  /**
   * Calls the register endpoint and returns the authenticated session.
   */
  async register(name: string, email: string, password: string): Promise<AuthSession> {
    const res = await apiClient.post("/auth/register", { name, email, password });
    return res.data.data as AuthSession;
  },

  /**
   * Requests a fresh access token using the refresh token cookie.
   */
  async refresh(): Promise<AuthSession> {
    const res = await apiClient.post("/auth/refresh");
    return res.data.data as AuthSession;
  },

  /**
   * Logs the user out on the server and clears the refresh token cookie.
   */
  async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
  }
};

