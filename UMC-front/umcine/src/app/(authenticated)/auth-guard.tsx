// src/app/(authenticated)/auth-guard.tsx

"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "../../stores/auth-store";

interface AuthGuardProps {
  children: ReactNode;
}

export default function AuthGuard({
  children,
}: AuthGuardProps) {
  const router = useRouter();

  const accessToken = useAuthStore(
    (state) => state.accessToken,
  );

  const hasHydrated = useAuthStore(
    (state) => state.hasHydrated,
  );

  useEffect(() => {
    if (hasHydrated && !accessToken) {
      router.replace("/login");
    }
  }, [hasHydrated, accessToken, router]);

  if (!hasHydrated || !accessToken) {
    return null;
  }

  return <>{children}</>;
}