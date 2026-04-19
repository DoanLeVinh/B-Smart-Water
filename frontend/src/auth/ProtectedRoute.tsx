import { Navigate, Outlet } from "react-router-dom";
import { useAuth, type UserRole } from "./AuthContext";

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
}

/**
 * Route guard — nếu chưa đăng nhập → redirect /login.
 * Nếu đã đăng nhập nhưng sai role → redirect /.
 * Render <Outlet /> cho nested routes.
 */
export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
