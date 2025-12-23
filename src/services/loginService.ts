// src/services/loginService.ts

interface LoginResponse {
  token: string;
}

export async function loginService(user: string, password: string): Promise<LoginResponse> {
  const res = await fetch("https://localhost:7147/api/Token/Authentication", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.errorMessage || "Usuario o contraseña incorrectos");
  }

  return res.json(); // { token }
}
