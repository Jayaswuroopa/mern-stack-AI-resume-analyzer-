/**
 * Axios API client instance.
 * Centralizing the HTTP client allows us to attach auth headers and handle token refresh in one place.
 */

import axios from "axios";
import { authApi } from "./authApi";

// Base URL is provided via Vite environment variables for flexibility across environments.
const baseURL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api/v1";

/**
 * Shared axios instance configured for the backend API.
 */
export const apiClient = axios.create({
  baseURL,
  withCredentials: true
});

let isRefreshing = false;
let pendingRequests: Array<() => void> = [];

/**
 * Attaches interceptors to automatically include access tokens and handle 401 responses.
 * This function is idempotent because interceptors are bound to the singleton `apiClient`.
 */
export function setupApiInterceptors(getAccessToken: () => string | null, setAccessToken: (token: string | null) => void) {
  apiClient.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      // Do not try to refresh again if the refresh call itself failed.
      if (originalRequest?.url?.includes("/auth/refresh")) {
        throw error;
      }

      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          await new Promise<void>((resolve) => {
            pendingRequests.push(resolve);
          });
          return apiClient(originalRequest);
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const session = await authApi.refresh();
          setAccessToken(session.accessToken);
          pendingRequests.forEach((cb) => cb());
          pendingRequests = [];
          return apiClient(originalRequest);
        } catch (refreshError) {
          setAccessToken(null);
          pendingRequests = [];
          throw refreshError;
        } finally {
          isRefreshing = false;
        }
      }

      throw error;
    }
  );
}

