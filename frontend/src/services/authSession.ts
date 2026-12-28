import type { AuthProfile } from "../types/auth";

let accessToken: string | null = null;
let currentUser: AuthProfile | null = null;
let expiresAt = 0;

// Store authenticated session
export const setSession = (
  token: string,
  profile: AuthProfile,
  expiresIn: number
): void => {
  accessToken = token;
  currentUser = profile;
  expiresAt = Date.now() + expiresIn * 1000;
};

// Clear session
export const clearSession = (): void => {
  accessToken = null;
  currentUser = null;
  expiresAt = 0;
};

// Retrieve access token
export const getAccessToken = (): string | null => {
  if (Date.now() >= expiresAt) {
    clearSession();
    return null;
  }

  return accessToken;
};

// Retrieve user profile
export const getUserProfile = (): AuthProfile | null => {
  if (!getAccessToken()) {
    return null;
  }

  return currentUser;
};

// Check authentication status
export const isAuthenticated = (): boolean => {
  return getAccessToken() !== null;
};