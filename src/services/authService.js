// src/services/authService.js

export const login = (username, password) => {
  // Simulasi login sederhana
  if (username === "admin" && password === "admin123") {
    localStorage.setItem("role", "admin");
    return { success: true, role: "admin" };
  } else if (username === "user" && password === "user123") {
    localStorage.setItem("role", "user");
    return { success: true, role: "user" };
  } else {
    return { success: false, message: "Username atau password salah" };
  }
};

export const logout = () => {
  localStorage.removeItem("role");
};

export const getRole = () => {
  return localStorage.getItem("role");
};
