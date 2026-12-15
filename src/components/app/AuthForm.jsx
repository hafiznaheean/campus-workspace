import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "@/firebase";
import { DOMAIN_HELP, isAcBdEmail } from "@/lib/validation";
import { friendlyError } from "@/lib/authErrors";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// One form for both pages. mode is "login" or "register".
// After a successful login the page redirects, because AuthContext updates `user`.
export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    const cleanEmail = email.trim().toLowerCase();
    if (!isAcBdEmail(cleanEmail)) {
      setError(DOMAIN_HELP);
      return;
    }

    setBusy(true);
    try {
      if (isRegister) {
        const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        await sendEmailVerification(credential.user);
        await signOut(auth);
        setPassword("");
        setNotice(
          "Account created. A verification link was sent to your institutional email. Verify it, then log in."
        );
      } else {
        const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
        if (!credential.user.emailVerified) {
          await signOut(auth);
          setError("Please verify your institutional email using the link we sent before logging in.");
        }
      }
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  // Optional Google sign-in with the same domain and verified-email checks.
  async function handleGoogle() {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      if (!isAcBdEmail(result.user.email)) {
        await signOut(auth);
        setError(DOMAIN_HELP);
      } else if (!result.user.emailVerified) {
        await signOut(auth);
        setError("Your Google account email must be verified before you can continue.");
      }
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl">{isRegister ? "Create your account" : "Welcome back"}</CardTitle>
        <CardDescription>
          {isRegister
            ? "Register with your institutional email."
            : "Log in with your institutional account."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Could not continue</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {notice && (
          <Alert>
            <AlertTitle>Check your inbox</AlertTitle>
            <AlertDescription>{notice}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Institutional email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@iiuc.ac.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <p className="text-xs text-muted-foreground">Only addresses ending in .ac.bd are accepted.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={6}
              required
            />
          </div>
          <Button type="submit" className="w-full" size="lg" disabled={busy}>
            {busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}
          </Button>
        </form>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">OR</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <Button type="button" variant="outline" className="w-full" size="lg" disabled={busy} onClick={handleGoogle}>
          Continue with Google (.ac.bd only)
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          {isRegister ? "Already registered? " : "New here? "}
          <Link
            to={isRegister ? "/login" : "/register"}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
