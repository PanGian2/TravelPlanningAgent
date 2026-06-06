import { Navigate } from "react-router-dom";
import { useAuth } from "../AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  // Check if the user is authenticated
  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{
          message: "You have to be logged in to access this page.",
          color: "warning",
        }}
      />
    );
  }

  // Check if the user has access to the specific trip
  return children;
};

export default ProtectedRoute;
