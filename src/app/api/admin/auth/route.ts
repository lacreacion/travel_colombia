import { NextResponse } from 'next/server';
import {
  clearAdminSession,
  getAdminSessionEmail,
  isAdminConfigured,
  setAdminSession,
  verifyAdminCredentials,
} from '@/lib/adminAuth';

export async function GET() {
  return NextResponse.json({ email: await getAdminSessionEmail() });
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: 'Configura ADMIN_EMAIL y una ADMIN_PASSWORD de al menos 16 caracteres.' }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const input = body && typeof body === 'object' && !Array.isArray(body)
      ? body as Record<string, unknown>
      : {};
    const email = typeof input.email === 'string' ? input.email : '';
    const password = typeof input.password === 'string' ? input.password : '';

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json({ error: 'Correo o contraseña incorrectos.' }, { status: 401 });
    }

    await setAdminSession();
    return NextResponse.json({ email: email.trim().toLowerCase() });
  } catch (error) {
    console.error('Error al iniciar sesión administrativa:', error);
    return NextResponse.json({ error: 'No se pudo iniciar sesión.' }, { status: 500 });
  }
}

export async function DELETE() {
  await clearAdminSession();
  return NextResponse.json({ success: true });
}