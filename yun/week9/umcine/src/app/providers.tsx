"use client";
import { useAuthStore } from "@/stores/auth-store";
import { useEffect, useState, type ReactNode } from "react";
import { useBookmarkStore } from "@/stores/bookmark-store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      }),
  );

  useEffect(() => {
    async function hydrateAuth() {
      try {
        await useAuthStore.persist.rehydrate();
      } catch (error) {
        console.error(error);
      } finally {
        useAuthStore.setState({ hasHydrated: true });
      }
    }

    void hydrateAuth();
  }, []);

  useEffect(() => {
    void useBookmarkStore.persist.rehydrate();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
