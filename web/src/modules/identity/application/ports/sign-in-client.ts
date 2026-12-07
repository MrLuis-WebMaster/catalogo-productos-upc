export type SignInClient = {
  requestToken(username: string, password: string): Promise<string>;
};
