// src/stores/auth-store.ts

"use client";

import { create } from "zustand";
import {
  createJSONStorage,
  persist,
} from "zustand/middleware";

import { browserStorage } from "../utils/browser-storage";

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

      storage: createJSONStorage(() => browserStorage),

      skipHydration: true,

      partialize: (state) => ({
        accessToken: state.accessToken,
      }),

      onRehydrateStorage: () => {
        return (_state, error) => {
          if (error) {
            console.error("인증 정보 복원 실패", error);
          }

          useAuthStore.setState({
            hasHydrated: true,
          });
        };
      },
    },
  ),
);