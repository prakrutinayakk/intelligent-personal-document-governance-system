/**
 * Document Vault - API Configuration (TypeScript)
 *
 * File Location: src/config/api.ts
 * Purpose: Central runtime values used by backend API services.
 */

export const API_CONFIG = {
  baseUrl: 'http://10.0.2.2:8086/api',
  timeout: 30000,
} as const;

export default API_CONFIG;
