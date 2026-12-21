import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../store/auth.store";
import PageLoader from "../components/common/PageLoader";

const GuestRoute = () => {
  const { isAuthenticated, checkingAuth } = useAuthStore();

  if (checkingAuth) {
    return <PageLoader />;
  }

  return isAuthenticated ? (
    <Navigate to="/" replace />
  ) : (
    <Outlet />
  );
};

export default GuestRoute;