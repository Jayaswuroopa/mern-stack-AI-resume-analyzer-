/**
 * Authentication context for the frontend.
 * This context centralizes the current user and access token so multiple components can react to auth state changes.
 */

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { authApi } from "../services/authApi";
import { setupApiInterceptors } from "../services/apiClient";

export type UserRole = "user" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * `AuthProvider` stores auth-related state and exposes helper functions for login/logout/register.
 * We keep token handling here so the rest of the app only deals with high-level auth concepts.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const interceptorsSetup = useRef(false);
  const accessTokenRef = useRef<string | null>(null);
  accessTokenRef.current = accessToken;

  /** Wire axios to use current access token and refresh on 401. Run once on mount. */
  useEffect(() => {
    if (interceptorsSetup.current) return;
    interceptorsSetup.current = true;
    setupApiInterceptors(
      () => accessTokenRef.current,
      (token) => setAccessToken(token)
    );
  }, []);

  /**
   * Attempts to refresh the session when the app first loads.
   * This lets users remain logged in across page reloads using the refresh token cookie.
   */
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const session = await authApi.refresh();
        setUser(session.user);
        setAccessToken(session.accessToken);
      } catch {
        setUser(null);
        setAccessToken(null);
      } finally {
        setIsLoading(false);
      }
    };

    void bootstrap();
  }, []);

  /**
   * Logs a user in using email/password credentials.
   * On success we persist the user and short-lived access token in memory.
   */
  const login = async (email: string, password: string) => {
    const session = await authApi.login(email, password);
    setUser(session.user);
    setAccessToken(session.accessToken);
  };

  /**
   * Registers a new user account and immediately authenticates them.
   * This keeps the UX smooth by avoiding an extra login step after signup.
   */
  const register = async (name: string, email: string, password: string) => {
    const session = await authApi.register(name, email, password);
    setUser(session.user);
    setAccessToken(session.accessToken);
  };

  /**
   * Logs the current user out and clears any in-memory auth state.
   * The backend also invalidates the refresh token to prevent reuse.
   */
  const logout = async () => {
    await authApi.logout();
    setUser(null);
    setAccessToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook that returns the current auth context value.
 * We use a custom hook to provide a clear error message if the provider is missing.
 */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

