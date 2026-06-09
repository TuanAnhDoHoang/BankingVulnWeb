/**
 * Auth Storage Service
 * Manages JWT tokens and user data in localStorage
 */

export interface UserData {
  id: string;
  email: string;
  username: string;
  balance: number;
  account_number: string;
  avatar_url?: string;
}

export interface AuthResponse {
  message: string;
  user: UserData;
  token: string;
}

const AUTH_TOKEN_KEY = 'authToken';
const USER_DATA_KEY = 'userData';

/**
 * Save authentication data (token and user info) to localStorage
 */
export function saveAuthData(authResponse: AuthResponse): void {
  localStorage.setItem(AUTH_TOKEN_KEY, authResponse.token);
  localStorage.setItem(USER_DATA_KEY, JSON.stringify(authResponse.user));
}

/**
 * Retrieve the authentication token from localStorage
 */
export function getAuthToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

/**
 * Retrieve user data from localStorage
 */
export function getUserData(): UserData | null {
  const data = localStorage.getItem(USER_DATA_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

/**
 * Clear all authentication data from localStorage (logout)
 */
export function clearAuthData(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(USER_DATA_KEY);
}
