import { Outlet, useNavigate } from "react-router-dom";
import NavBar from "@/components/app/NavBar";
import { useAuth } from "@/context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <NavBar user={user} onSignOut={handleSignOut} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t bg-background py-4 text-center text-xs text-muted-foreground">
        Campus Workspace · CSE-2340 Software Development I
      </footer>
    </div>
  );
}