export type AdminStatus = "active" | "inactive";

export interface SafeAdmin {
  id: string;
  name: string;
  email: string;
  status: AdminStatus;
  lastLoginAt: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface JwtAdminPayload {
  id: string;
  email: string;
  type: "access";
  iat?: number;
  exp?: number;
}

export interface LoginInput {
  email: string;
  password: string;
}
