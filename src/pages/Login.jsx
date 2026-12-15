import { Navigate, useLocation } from "react-router-dom";
import AuthForm from "@/components/app/AuthForm";
import PageHeading from "@/components/app/PageHeading";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Already signed in (or just signed in): go where the user was heading, or the dashboard.
  if (!loading && user) {
    return <Navigate to={location.state?.from?.pathname || "/dashboard"} replace />;
  }

  return (
    <div>
      <PageHeading title="Log in" description="Access your private workspace." />
      <AuthForm mode="login" />
    </div>
  );
}
