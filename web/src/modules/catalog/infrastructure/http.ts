import { session } from "@/modules/identity/infrastructure/session";

const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";
const secret = process.env.NEXT_PUBLIC_JWT_SECRET ?? "";

export async function api<T>(path: string, init: RequestInit & { tokenInBody?: boolean } = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("X-Jwt-Secret", secret);
  const token = session.read();
  let body = init.body;
  if (init.tokenInBody && token) {
    const payload = body ? JSON.parse(String(body)) : {};
    payload.token = token;
    body = JSON.stringify(payload);
    headers.set("Content-Type", "application/json");
  } else if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  const response = await fetch(`${base}${path}`, { ...init, headers, body });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new Error(data?.message ?? response.statusText);
  }
  return data as T;
}
