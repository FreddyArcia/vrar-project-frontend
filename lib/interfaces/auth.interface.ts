export interface ErrorData {
  data: string;
  detail: string;
  error: string;
  meta: string;
  status_code: number;
}

export interface ErrorResponse {
  status_code: number; // 400 o 401
  detail: string;
  error: ErrorData;
}

export interface UserData {
  email: string;
  role: string;
  uuid: string;
  verified: boolean;
}

export interface LoginResponseData {
  access_token: string;
  token_type: string;
  user: UserData;
}

export interface LoginSuccessResponse {
  status_code: number; // 200
  detail: string;
  data: LoginResponseData;
}

export type LoginResponse = LoginSuccessResponse | ErrorResponse;

export interface SignupResponseData {
  created_at: string;
  email: string;
  role: string;
  uuid: string;
  verified: boolean;
}

export interface SignupSuccessResponse {
  status_code: number; // 200
  detail: string;
  data: SignupResponseData;
}

export type SignupResponse = SignupSuccessResponse | ErrorResponse;

export interface MessageSuccessResponse {
  message: string;
}

export type VerifyResponse = MessageSuccessResponse | ErrorResponse;
export type LogoutResponse = MessageSuccessResponse | ErrorResponse;
export type RecoverPasswordResponse = MessageSuccessResponse | ErrorResponse;
export type ResetPasswordResponse = MessageSuccessResponse | ErrorResponse;
export type ResendVerifyResponse = MessageSuccessResponse | ErrorResponse;
