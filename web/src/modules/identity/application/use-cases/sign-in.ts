import type { SignInClient } from "@/modules/identity/application/ports/sign-in-client";

export async function signIn(client: SignInClient, username: string, password: string): Promise<string> {
  return client.requestToken(username, password);
}
