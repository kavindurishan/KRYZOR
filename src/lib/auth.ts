import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "noverth_admin_session";
export const CUSTOMER_COOKIE_NAME = "noverth_customer_session";

function getSessionSecret(): string {
  const secret =
    process.env.SESSION_SECRET ||
    process.env.ADMIN_PASSCODE ||
    "noverth-dev-fallback-secret-change-in-env";
  return crypto.createHash("sha256").update(secret).digest("hex");
}

function signPayload(payload: string): string {
  return crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

export function createSignedToken(data: Record<string, unknown>): string {
  const payload = Buffer.from(JSON.stringify(data)).toString("base64url");
  const sig = signPayload(payload);
  return `${payload}.${sig}`;
}

export function verifySignedToken<T extends Record<string, unknown>>(token: string): T | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = signPayload(payload);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as T;
    if (typeof parsed.exp === "number" && Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE || "noverth2026";
}

export function createAdminSessionToken(): string {
  return createSignedToken({
    role: "admin",
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  const parsed = verifySignedToken<{ role?: string }>(token);
  return parsed?.role === "admin";
}

export function createCustomerSessionToken(customerId: string, email: string): string {
  return createSignedToken({
    role: "customer",
    customerId,
    email,
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000,
  });
}

export async function getCustomerSession(): Promise<{ customerId: string; email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(CUSTOMER_COOKIE_NAME)?.value;
  if (!token) return null;
  const parsed = verifySignedToken<{ role?: string; customerId?: string; email?: string }>(token);
  if (parsed?.role !== "customer" || !parsed.customerId || !parsed.email) {
    return null;
  }
  return { customerId: parsed.customerId, email: parsed.email };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}
