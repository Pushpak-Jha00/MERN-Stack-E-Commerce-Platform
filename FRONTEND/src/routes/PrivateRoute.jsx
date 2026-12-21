
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuthStore from "../store/auth.store";

const PrivateRoute = () => {
  const { isAuthenticated, checkingAuth } = useAuthStore();
  const location = useLocation();

  if (checkingAuth) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate
      to="/login"
      state={{ from: location }}
      replace
    />
  );
};

export default PrivateRoute;
