import { Navigate } from "react-router-dom";
import AuthForm from "@/components/app/AuthForm";
import PageHeading from "@/components/app/PageHeading";
import { useAuth } from "@/context/AuthContext";

export default function Register() {
  const { user, loading } = useAuth();

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div>
      <PageHeading title="Register" description="Create an account with your institutional email." />
      <AuthForm mode="register" />
    </div>
  );
}
