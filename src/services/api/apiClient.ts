/**
 * Document Vault - API Client Configuration (TypeScript)
 *
 * File Location: src/services/api/apiClient.ts
 * Purpose: Central Axios client configuration for all backend API communication.
 */

import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_CONFIG } from '../../config/api';

const API_BASE_URL = API_CONFIG.baseUrl;

export interface ApiErrorResponse {
  message?: string;
  error?: string;
  errors?: Record<string, string | string[]>;
}

const getServerValidationMessage = (errors?: ApiErrorResponse['errors']): string | undefined => {
  const firstError = errors ? Object.values(errors)[0] : undefined;

  if (Array.isArray(firstError)) {
    return firstError[0];
  }

  return firstError;
};

/** Converts network and server failures into a message suitable for user-facing feedback. */
export const getApiErrorMessage = (error: unknown, fallbackMessage: string): string => {
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return error instanceof Error && error.message ? error.message : fallbackMessage;
  }

  const serverData = error.response?.data;
  const serverMessage =
    serverData?.message || serverData?.error || getServerValidationMessage(serverData?.errors);

  if (serverMessage) {
    return serverMessage;
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return 'The request timed out. Please try again.';
  }

  if (!error.response) {
    return 'Unable to connect to the server. Check your internet connection and try again.';
  }

  if (error.response.status === 401) {
    return 'Invalid email address or password.';
  }

  if (error.response.status === 409) {
    return 'An account already exists with this email address.';
  }

  if (error.response.status >= 500) {
    return 'The server is unavailable right now. Please try again later.';
  }

  return fallbackMessage;
};

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_CONFIG.timeout,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Request interceptor keeps common request headers consistent across API modules.
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    config.headers.Accept = 'application/json';
    config.headers['Content-Type'] = 'application/json';

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response interceptor preserves Axios responses while services convert failures into UI messages.
apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => Promise.reject(error),
);

export { API_BASE_URL };
export default apiClient;
