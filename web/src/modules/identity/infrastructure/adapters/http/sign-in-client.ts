import type { SignInClient } from "@/modules/identity/application/ports/sign-in-client";
import { api } from "@/shared/infrastructure/http/client";

export const httpSignIn: SignInClient = {
  async requestToken(username, password) {
    const result = await api<{ accessToken: string }>(
      `/auth/login?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
    );
    return result.accessToken;
  },
};
