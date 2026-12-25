import { useState } from "react";

import AuthContext from "./AuthContext.js";

import {
  loginUser as loginApi,
  logoutUser as logoutApi,
  registerUser as registerApi,
} from "../services/authService";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [username, setUsername] = useState(
    () => localStorage.getItem("username")
  );

  const [role, setRole] = useState(
    () => localStorage.getItem("role")
  );

  const login = async (credentials) => {
    const response = await loginApi(credentials);

    setToken(response.token);
    setUsername(response.username);
    setRole(response.role);

    return response;
  };

  const register = async (userData) => {
    return await registerApi(userData);
  };

  const logout = () => {
    logoutApi();
    setToken(null);
    setUsername(null);
    setRole(null);
  };

  const value = {
    token,
    username,
    role,
    isAdmin: role === "ADMIN",
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};