import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from './AuthContexts';

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

 
  if (!user) {
    // Redirect to login and keep track of current location
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
