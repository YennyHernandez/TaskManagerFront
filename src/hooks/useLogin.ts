import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { loginService } from "../services/loginService";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const auth = useAuth();
  if (!auth) throw new Error("Auth context not found");
  const { login: authLogin } = auth;

  // Form hooks
  const loginForm = useForm<{
    username: string;
    password: string;
  }>({
    defaultValues: {
      username: "",
      password: ""
    }
  });

  // Login state
  

  const handleLogin = async (data: { username: string; password: string }) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await loginService(data.username, data.password);
      authLogin(response.token, data.username);
      setSuccess("¡Inicio de sesión exitoso!, redirigiendo...");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    // Forms
    loginForm,

    // State
    loading,
    error,
    success,
    // Actions
    handleLogin,
  };
};