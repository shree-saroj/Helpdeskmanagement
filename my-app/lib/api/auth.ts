import { z } from "zod";
import { registerSchema } from "../validations/auth";

export type RegisterInput = z.infer<typeof registerSchema>;

type RegisterResponse = {
  success: boolean;
  message: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: "CUSTOMER" | "SUPPORT_STAFF";
  };
};

export type LoginInput = {
  email: string;
  password: string;
};
export async function registerUser(data: RegisterInput) {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result: RegisterResponse = await response.json();

  if (!response.ok || !result.user) {
    throw new Error(result.message || "Registration failed");
  }

  return result.user;
}

export async function loginUser(data: LoginInput) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Login failed");
  }

  return result.user;
}

export async function getCurrentUser() {
  const response = await fetch("/api/auth/me", {
    method: "GET",
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch user");
  }

  return result.user;
}

export async function logoutUser() {
  const response = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Logout failed");
  }

  return result;
}

