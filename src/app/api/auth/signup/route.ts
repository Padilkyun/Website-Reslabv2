import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword } from '../../../../lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, nama, nim, angkatan, umur, hobi, password } = await req.json();

    if (!email || !nama || !nim || !angkatan || !umur || !hobi || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        nama,
        nim,
        angkatan,
        umur: parseInt(umur),
        hobi,
        password: hashedPassword,
        emailVerified: true,
      },
    });

    return NextResponse.json({ message: 'User created successfully' }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
