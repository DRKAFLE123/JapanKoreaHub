import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import {
  getAuthUserFromRequest,
  signJwtToken,
  AUTH_COOKIE_MAX_AGE,
  isSecureCookieRequest,
} from '@/lib/auth-security';

export async function GET(request: Request) {
  try {
    const authUser = getAuthUserFromRequest(request);
    if (!authUser) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    const user = await db.user.findUnique({
      where: { id: authUser.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        streakDays: true,
        longestStreak: true,
        points: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { authenticated: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Sliding session refresh so active learners do not get logged out
    const refreshedToken = signJwtToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      authenticated: true,
      user,
    });

    response.cookies.set({
      name: 'auth_token',
      value: refreshedToken,
      httpOnly: true,
      secure: isSecureCookieRequest(request),
      sameSite: 'lax',
      path: '/',
      maxAge: AUTH_COOKIE_MAX_AGE,
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { authenticated: false, error: error?.message || 'Server error' },
      { status: 500 }
    );
  }
}
