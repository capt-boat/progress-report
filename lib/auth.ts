// Simple password-gated admin session. Uses the Web Crypto API (not
// node:crypto) so the same code works in both the Node runtime (login
// route) and the Edge runtime (middleware) without a runtime mismatch.

export const ADMIN_COOKIE_NAME = "stage_admin_session";
const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 12; // 12 hours

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "dev-secret-change-me";
}

export function checkPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(expected) && password === expected;
}

export async function createSessionToken(): Promise<string> {
  const issuedAt = Date.now().toString();
  const sig = await sha256Hex(`${issuedAt}.${getSecret()}`);
  return `${issuedAt}.${sig}`;
}

export async function isValidSessionToken(token: string | null | undefined): Promise<boolean> {
  if (!token) return false;
  const [issuedAt, sig] = token.split(".");
  if (!issuedAt || !sig) return false;
  const expectedSig = await sha256Hex(`${issuedAt}.${getSecret()}`);
  if (expectedSig !== sig) return false;
  const age = Date.now() - Number(issuedAt);
  return age >= 0 && age < SESSION_MAX_AGE_MS;
}
