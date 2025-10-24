import { createContext, useContext, useMemo } from "react";
import { useStore } from "zustand";
import type { StoreApi } from "zustand/vanilla";
import { createAuthStore, type AuthState } from "./authStore";
import type { IAuthRepository } from "../repository/auth-repository";

const AuthStoreCtx = createContext<StoreApi<AuthState> | null>(null);

type Props = {
  repo: IAuthRepository;
  children: React.ReactNode;
};

export function AuthStoreProvider({ repo, children }: Props) {
  // one store instance for this provider (memoized by repo)
  const store = useMemo(() => createAuthStore(repo), [repo]);

  return (
    <AuthStoreCtx.Provider value={store}>{children}</AuthStoreCtx.Provider>
  );
}

// Selector-friendly hook:
//   const items = useBookStore(s => s.items)
export function useAuthStore<T>(selector: (s: AuthState) => T): T {
  const store = useContext(AuthStoreCtx);
  if (!store)
    throw new Error("useAuthStore must be used within <AuthStoreProvider>");
  return useStore(store, selector);
}
