// test/authStore.test.ts
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  createAuthStore,
  type AuthState,
} from "../../modules/auth/core/authStore";
import { type IAuthRepository } from "../../modules/auth/repository/auth-repository";

describe("createAuthStore", () => {
  let repo: IAuthRepository;
  let store: ReturnType<typeof createAuthStore>;

  beforeEach(() => {
    repo = { login: vi.fn() };
    store = createAuthStore(repo);
  });

  it("login() success: sets loading -> true, then logged in + token, then loading -> false", async () => {
    (repo.login as any).mockResolvedValueOnce("ACCESS_TOKEN_123");

    // call without awaiting to inspect the transient loading state
    const p = store.getState().login("mario", "secret");

    // immediately after call, loading should be true
    expect(store.getState().isLoggingIn).toBe(true);
    expect(repo.login).toHaveBeenCalledWith("mario", "secret");

    const token = await p;

    // after resolve
    const s = store.getState();
    expect(token).toBe("ACCESS_TOKEN_123");
    expect(s.isLoggingIn).toBe(false);
    expect(s.isLoggedIn).toBe(true);
    expect(s.accessToken).toBe("ACCESS_TOKEN_123");
    // note: your store never clears loginError on success; asserting it's unchanged:
    expect(s.loginError).toBe(""); // stays as initial value
  });

  it("login() failure: sets error, loading -> false, stays logged out, rethrows", async () => {
    (repo.login as any).mockRejectedValueOnce(new Error("invalid credentials"));

    const call = store.getState().login("mario", "wrong");

    // loading flips to true right away
    expect(store.getState().isLoggingIn).toBe(true);

    await expect(call).rejects.toThrow("invalid credentials");

    const s = store.getState();
    expect(s.isLoggingIn).toBe(false); // finally{}
    expect(s.isLoggedIn).toBe(false);
    expect(s.accessToken).toBe("");
    expect(s.loginError).toBe("invalid credentials"); // catch{}
  });

  it("login() always resets isLoggingIn to false even if repo resolves immediately", async () => {
    // Resolve synchronously to simulate a very fast API
    (repo.login as any).mockResolvedValueOnce("FAST_TOKEN");

    await store.getState().login("fast", "path");

    expect(store.getState().isLoggingIn).toBe(false);
  });
});
