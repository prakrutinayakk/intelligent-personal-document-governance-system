/**
 * Document Vault - Authentication API Service (TypeScript)
 *
 * File Location: src/services/api/authApi.ts
 * Purpose: Typed authentication API methods for login and account registration requests.
 */

import { AuthUser } from '../../types/auth';
import apiClient, { getApiErrorMessage } from './apiClient';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: AuthUser;
}
export interface SignupRequest {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  user?: AuthUser;
}

/** Sends login credentials to the authentication endpoint. */

export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  try {
    const response = await apiClient.post<LoginResponse>('/auth/login', payload);
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'Unable to sign in. Please try again.'));
  }
};

export const register = async (payload: SignupRequest): Promise<SignupResponse> => {
  try {
    const response = await apiClient.post<SignupResponse>('/auth/signup', payload);

export const register = async (payload: SignupRequest): Promise<SignupResponse> => {
  try {
    const response = await apiClient.post<SignupResponse>('/auth/signup', payload);

    console.log('REGISTER RESPONSE:', response.data);

    return response.data;
  } catch (error) {
    console.log('REGISTER ERROR:', error);
    throw new Error(
      getApiErrorMessage(error, 'Unable to create your account. Please try again.')
    );
  }
};

    return response.data;
  } catch (error) {
    console.log('REGISTER ERROR:', error);
    throw new Error(
      getApiErrorMessage(error, 'Unable to create your account. Please try again.')
    );
  }
};