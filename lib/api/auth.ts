import { apiFetch } from "../fetcher";
import {
  LoginResponse,
  LogoutResponse,
  RecoverPasswordResponse,
  ResendVerifyResponse,
  ResetPasswordResponse,
  SignupResponse,
  VerifyResponse,
} from "../interfaces/auth.interface";

export interface PoginPayload {
  email: string;
  password: string;
}

export async function login(payload: PoginPayload): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/v1/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface SignupPayload {
  user_name: string;
  email: string;
  password: string;
  country: string;
}

export async function signup(payload: SignupPayload): Promise<SignupResponse> {
  return apiFetch<SignupResponse>("/v1/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function logout(token: string): Promise<LogoutResponse> {
  const res = await apiFetch<LogoutResponse>("/v1/auth/logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      // Si el backend lo necesita explícito:
      "Content-Type": "application/json",
    },
  });
  console.log("[logout]", res);

  return res;
}

export interface RecoverPasswordPayload {
  email: string;
}

export async function recoverPassword(
  payload: RecoverPasswordPayload
): Promise<RecoverPasswordResponse> {
  return apiFetch<RecoverPasswordResponse>("/v1/auth/recover", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface ResetPasswordPayload {
  code: string;
  email: string;
  new_password: string;
}

export async function resetPassword(
  payload: ResetPasswordPayload
): Promise<ResetPasswordResponse> {
  return apiFetch<ResetPasswordResponse>("/v1/auth/reset", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function resendVerification(): Promise<ResendVerifyResponse> {
  return apiFetch<ResendVerifyResponse>("/v1/auth/verify/resend", {
    method: "POST",
  });
}

export async function verifyEmail(
  email: string,
  code: string
): Promise<VerifyResponse> {
  const queryParams = new URLSearchParams({ email, code }).toString();

  return apiFetch<VerifyResponse>(`/v1/auth/verify?${queryParams}`, {
    method: "GET",
  });
}
