import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  const correctPassword = process.env.APP_PASSWORD || 'workout2024';

  if (password === correctPassword) {
    // Create a simple session token
    const sessionToken = Buffer.from(
      JSON.stringify({ authenticated: true, timestamp: Date.now() })
    ).toString('base64');

    const cookieStore = await cookies();
    cookieStore.set('workout_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete('workout_session');
  return NextResponse.json({ success: true });
}

