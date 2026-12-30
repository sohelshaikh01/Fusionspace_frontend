import { Navigate } from "react-router-dom";
import { useAuth } from "../../context";

const RequireAuth = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default RequireAuth;
