const TOKEN = "catalog.token";

export const session = {
  read(): string | null {
    return localStorage.getItem(TOKEN);
  },
  write(token: string): void {
    localStorage.setItem(TOKEN, token);
  },
  clear(): void {
    localStorage.removeItem(TOKEN);
  },
  role(token: string): string {
    try {
      const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      return String(payload.role ?? "");
    } catch {
      return "";
    }
  },
};
