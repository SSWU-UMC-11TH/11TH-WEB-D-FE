// src/stores/auth-store.ts

"use client";

import { create } from "zustand";
import {
  createJSONStorage,
  persist,
} from "zustand/middleware";

interface AuthStore {
  accessToken: string | null;
  hasHydrated: boolean;
  setAccessToken: (accessToken: string) => void;
  clearAccessToken: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: null,
      hasHydrated: false,

      setAccessToken: (accessToken) =>
        set({ accessToken }),

      clearAccessToken: () =>
        set({ accessToken: null }),

      setHasHydrated: (hasHydrated) =>
        set({ hasHydrated }),
    }),
    {
      name: "umcine-auth-store",

      storage: createJSONStorage(() => localStorage),

      skipHydration: true,

      partialize: (state) => ({
        accessToken: state.accessToken,
      }),

      onRehydrateStorage: (state) => {
        return () => {
          state.setHasHydrated(true);
        };
      },
    },
  ),
);