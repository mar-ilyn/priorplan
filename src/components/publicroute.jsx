import { Navigate } from "react-router-dom";

export default function PublicRoute ({ children }) {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  return user ? <Navigate to="/calendario" replace /> : children;
};