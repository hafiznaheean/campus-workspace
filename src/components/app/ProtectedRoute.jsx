import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait for Firebase to restore the session, so a refresh doesn't bounce a valid user.
  if (loading) {
    return (
      <p className="py-20 text-center text-sm text-muted-foreground">
        Checking authentication...
      </p>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}