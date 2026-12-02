// src/app/login/login-guard.tsx

"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "../../stores/auth-store";

interface LoginGuardProps {
  children: ReactNode;
}

export default function LoginGuard({
  children,
}: LoginGuardProps) {
  const router = useRouter();

  const accessToken = useAuthStore(
    (state) => state.accessToken,
  );

  const hasHydrated = useAuthStore(
    (state) => state.hasHydrated,
  );

  useEffect(() => {
    if (hasHydrated && accessToken) {
      router.replace("/");
    }
  }, [hasHydrated, accessToken, router]);

  if (!hasHydrated || accessToken) {
    return null;
  }

  return <>{children}</>;
}