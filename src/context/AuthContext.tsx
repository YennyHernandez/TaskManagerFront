
import React, { createContext, useContext, useState, useEffect } from "react";
import jwtDecode from "jwt-decode";

interface DecodedToken {
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string;
  // Add other claims if needed
}

interface AuthContextType {
  token: string | null;
  username: string | null;
  role: string | null;
  login: (token: string, username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [username, setUsername] = useState(localStorage.getItem("username") || null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      try {
        if (token && token.trim() !== "") {
          const decoded = jwtDecode<DecodedToken>(token);
          setRole(decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]);
        }
      } catch (err) {
        console.error("Token inválido", err);
        logout();
      }
    }
  }, [token]);

  const login = (token: string, username: string) => {
    setToken(token);
    setUsername(username);
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
  };

  const logout = () => {
    setToken(null);
    setUsername(null);
    setRole(null);
    localStorage.removeItem("token");
    localStorage.removeItem("username");
  };

  return (
    <AuthContext.Provider value={{ token, username, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
