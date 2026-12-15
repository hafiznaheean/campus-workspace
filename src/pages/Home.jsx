import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const features = [
  {
    title: "Institutional sign-in",
    text: "Only verified @ac.bd email addresses can enter the workspace.",
  },
  {
    title: "Private notes",
    text: "Add, edit and delete notes that only you can see.",
  },
  {
    title: "Saved in the cloud",
    text: "Your notes are stored securely and are there when you come back.",
  },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="space-y-12">
      <section className="py-8 text-center sm:py-14">
        <p className="mb-3 text-sm font-medium text-muted-foreground">Department of CSE · IIUC</p>
        <h1 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Campus Workspace
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          A lightweight online workspace where students sign in with their institutional email and
          keep personal notes in one private place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard" className={buttonVariants({ size: "lg" })}>
                Go to dashboard
              </Link>
              <Link to="/notes" className={buttonVariants({ size: "lg", variant: "outline" })}>
                Open my notes
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className={buttonVariants({ size: "lg" })}>
                Sign in
              </Link>
              <Link to="/register" className={buttonVariants({ size: "lg", variant: "outline" })}>
                Register
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title}>
            <CardHeader>
              <CardTitle>{f.title}</CardTitle>
              <CardDescription>{f.text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}
