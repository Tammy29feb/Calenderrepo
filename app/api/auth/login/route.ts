import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/app/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // For demo purposes, accept these test credentials
    const validCredentials = [
      { email: 'admin@example.com', password: 'password' },
      { email: 'munna@test.com', password: '123456' },
      { email: 'test@example.com', password: 'password' },
      { email: 'demo@test.com', password: '123456' }
    ];

    const isValidCredential = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );

    if (!isValidCredential) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Return success
    return NextResponse.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
