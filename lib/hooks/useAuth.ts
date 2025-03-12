"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  login,
  signup,
  logout,
  recoverPassword,
  resetPassword,
  resendVerification,
  verifyEmail,
  PoginPayload,
  SignupPayload,
  ResetPasswordPayload,
} from "../api/auth";

import {
  LogoutResponse,
  RecoverPasswordResponse,
  ResetPasswordResponse,
  ResendVerifyResponse,
  VerifyResponse,
  LoginSuccessResponse,
  SignupSuccessResponse,
} from "../interfaces/auth.interface";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = (errMsg: string) => {
    toast.error(errMsg);
    setError(errMsg);
  };

  // Login
  const loginUser = async (
    payload: PoginPayload
  ): Promise<LoginSuccessResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await login(payload);
      toast.success("Login exitoso");
      return res as LoginSuccessResponse;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Signup
  const signupUser = async (
    payload: SignupPayload
  ): Promise<SignupSuccessResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await signup(payload);

      toast.success("Usuario registrado correctamente");
      return res as SignupSuccessResponse;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logoutUser = async (token: string): Promise<LogoutResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await logout(token);
      console.log("[logoutUser]", res);
      toast.success("Sesión cerrada");
      return res;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Recover Password
  const recoverUserPassword = async (
    email: string
  ): Promise<RecoverPasswordResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await recoverPassword({ email });

      return res;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Reset Password
  const resetUserPassword = async (
    payload: ResetPasswordPayload
  ): Promise<ResetPasswordResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await resetPassword(payload);

      toast.success("Contraseña actualizada");
      return res;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Resend Verification Email
  const resendVerificationEmail = async (): Promise<ResendVerifyResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await resendVerification();

      toast.success("Correo de verificación reenviado");
      return res;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Verify Email
  const verifyUserEmail = async (
    email: string,
    code: string
  ): Promise<VerifyResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await verifyEmail(email, code);
      toast.success("Correo verificado");
      return res;
    } catch (error) {
      handleError((error as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    loginUser,
    signupUser,
    logoutUser,
    recoverUserPassword,
    resetUserPassword,
    resendVerificationEmail,
    verifyUserEmail,
  };
}
