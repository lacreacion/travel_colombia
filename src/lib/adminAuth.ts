import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const ADMIN_COOKIE = 'travel_colombia_admin_session';
const ADMIN_SESSION_SECONDS = 60 * 60 * 8;

interface AdminConfig {
  email: string;
  password: string;
}

function readAdminConfig(): AdminConfig | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.AUTH_SESSION_SECRET;

  if (
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !password ||
    password.length < 16 ||
    !sessionSecret ||
    Buffer.byteLength(sessionSecret) < 32
  ) {
    return null;
  }

  return { email, password };
}

function getSessionSecret(): string {
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error('AUTH_SESSION_SECRET must contain at least 32 bytes.');
  }
  return secret;
}

function sign(payload: string): Buffer {
  return createHmac('sha256', getSessionSecret()).update(payload).digest();
}

function constantTimeEqual(left: string, right: string): boolean {
  const leftHash = createHash('sha256').update(left).digest();
  const rightHash = createHash('sha256').update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function isAdminConfigured(): boolean {
  return readAdminConfig() !== null;
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const config = readAdminConfig();
  if (!config || email.trim().toLowerCase() !== config.email) return false;
  return constantTimeEqual(password, config.password);
}

export async function setAdminSession(): Promise<void> {
  const config = readAdminConfig();
  if (!config) throw new Error('Admin credentials are not configured.');

  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS;
  const payload = Buffer.from(JSON.stringify({ email: config.email, expiresAt })).toString('base64url');
  const token = `${payload}.${sign(payload).toString('base64url')}`;
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: ADMIN_SESSION_SECONDS,
  });
}

export async function getAdminSessionEmail(): Promise<string | null> {
  const config = readAdminConfig();
  if (!config) return null;

  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return null;

  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return null;

  try {
    const expectedSignature = sign(payload);
    const actualSignature = Buffer.from(signature, 'base64url');
    if (
      actualSignature.length !== expectedSignature.length ||
      !timingSafeEqual(actualSignature, expectedSignature)
    ) {
      return null;
    }

    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      email?: unknown;
      expiresAt?: unknown;
    };
    if (
      session.email !== config.email ||
      typeof session.expiresAt !== 'number' ||
      session.expiresAt <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return config.email;
  } catch {
    return null;
  }
}

export async function clearAdminSession(): Promise<void> {
  (await cookies()).delete(ADMIN_COOKIE);
}