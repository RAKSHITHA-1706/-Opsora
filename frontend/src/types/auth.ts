export type UserRole = "OWNER" | "ENGINEER" | "VIEWER";

export interface User {
  id: string;
  fullName: string;
  email: string;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  createdAt?: string;
  lastLoginAt?: string | null;
}

export interface Workspace {
  id: string;
  name: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthProfile {
  user: User;
  workspace: Workspace;
  role: UserRole;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: AuthProfile;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: AuthProfile & {
    accessToken: string;
    expiresIn: number;
  };
}

export interface ProfileResponse {
  success: boolean;
  data: AuthProfile & {
    membershipId: string;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
}