import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  let user = null;
  
  try {
    const userData = localStorage.getItem("user");
    user = userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error parsing user data:", error);
    localStorage.removeItem("user");
  }

  if (!user) {
    return <Navigate to="/ingreso" replace />;
  }

  return children;
}