"use client";
import React, { useEffect, useState } from "react";
import LoginCard from "./LoginCard";

export default function AuthGate({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    setHydrated(true);
    try {
      const logged = typeof window !== "undefined" && localStorage.getItem("loggedIn") === "true";
      setIsAuthed(Boolean(logged));
    } catch (e) {
      setIsAuthed(false);
    }
  }, []);

  if (!hydrated) {
    return null;
  }

  if (!isAuthed) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-black/60 to-black/80">
        <div className="w-full max-w-xl px-4">
          <LoginCard onAuthenticated={() => setIsAuthed(true)} />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}