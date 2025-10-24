import { createStore } from "zustand";
import type { IAuthRepository } from "../repository/auth-repository";

export interface AuthState {
  isLoggedIn: boolean;
  isLoggingIn: boolean;
  accessToken: string;
  loginError: string;
  login: (username: string, password: string) => Promise<string | undefined>;
}

export const createAuthStore = (authRepository: IAuthRepository) =>
  createStore<AuthState>((set, get) => ({
    isLoggedIn: false,
    isLoggingIn: false,
    accessToken: "",
    loginError: "",
    async login(username, password) {
      try {
        set({ isLoggingIn: true });

        const accessToken = await authRepository.login(username, password);

        set({ isLoggedIn: true, accessToken: accessToken });

        return accessToken;
      } catch (e: any) {
        set({ loginError: e.message });
        throw e;
      } finally {
        set({ isLoggingIn: false });
      }
    },
  }));

// const useAuthStore = create<AuthState>((set) => ({
//   isLoggedIn: false,
//   isLoggingIn: false,
//   accessToken: "",
//   loginError: "",
//   async login(username, password) {
//     try {
//       set({ isLoggingIn: true });

//       const res = await axios.post<LoginResponse>(
//         `http://localhost:5144/api/v1/auth/login`,
//         { data: { username, password } }
//       );

//       set({ isLoggedIn: true, accessToken: res.data.data.access_token ?? "" });

//       return res.data;
//     } catch (e: any) {
//       set({ loginError: e.message });
//       throw e;
//     } finally {
//       set({ isLoggingIn: false });
//     }
//   },
// }));

// export default useAuthStore;
