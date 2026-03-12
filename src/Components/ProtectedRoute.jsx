import { Navigate } from "react-router-dom";
import { getSession } from "../utils/session";

const ProtectedRoute = ({ children }) => {
  const user = getSession();

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
