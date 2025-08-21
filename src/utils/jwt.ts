import { useState } from "react";

function getToken() {
  return localStorage.getItem("token");
}

function setToken(token: string) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

// ✅ Mock authentication (replace with your real auth state)
const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!getToken());
  return { isLoggedIn, setIsLoggedIn };
};

export { getToken, setToken, removeToken, useAuth };
