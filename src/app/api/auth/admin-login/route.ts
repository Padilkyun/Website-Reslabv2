import { NextRequest, NextResponse } from 'next/server';
import { generateToken } from '../../../../lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (username === 'reslab' && password === 'reslabkiw123') {
      const token = generateToken({ role: 'admin', username });
      return NextResponse.json({ token }, { status: 200 });
    } else {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
