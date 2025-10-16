"use client";

import { Header } from "./Header";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";

function ClientHeaderTheme() {
  const { setTheme, resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  const { isAuthenticated, signOut } = useAuth();
  const router = useRouter();

  const handleToggleTheme = () => setTheme(isDarkMode ? "light" : "dark");

  const handleSignIn = () => {
    router.push("/signin");
  };

  const handleSignUp = () => {
    router.push("/signup");
  };

  return (
    <Header
      isDarkMode={isDarkMode}
      onToggleTheme={handleToggleTheme}
      onSignIn={handleSignIn}
      onSignUp={handleSignUp}
      isAuthenticated={isAuthenticated}
      onSignOut={signOut}
    />
  );
}

export default ClientHeaderTheme;
