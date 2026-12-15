import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { isAcBdEmail } from "@/lib/validation";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Runs on page load and on every login/logout, so a refresh keeps valid users signed in.
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      const allowed =
        currentUser && currentUser.emailVerified && isAcBdEmail(currentUser.email);
      setUser(allowed ? currentUser : null);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}