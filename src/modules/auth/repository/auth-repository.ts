import axios from "axios";

interface LoginResponse {
  success: boolean;
  data: {
    access_token: string | null;
    role_action: string | null;
    id_token: string | null;
    roles: string[];
  };
}

export interface IAuthRepository {
  login(username: string, password: string): Promise<string>;
}

export class AuthRepository implements IAuthRepository {
  async login(username: string, password: string): Promise<string> {
    const res = await axios.post<LoginResponse>(
      `${import.meta.env.VITE_BACKEND_API_URL}/api/v1/auth/login`,
      { data: { username, password } }
    );

    return res.data.data.access_token ?? "";
  }
}
