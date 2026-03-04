import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../lib/auth';
import prisma from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { link, praktikumType } = await req.json();
    if (!link || !praktikumType) {
      return NextResponse.json({ error: 'Link and praktikumType are required' }, { status: 400 });
    }

    let registration;
    if (praktikumType === 'par') {
      registration = await prisma.parRegistration.create({
        data: {
          link
        }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      registration = await prisma.sistemTertanamRegistration.create({
        data: {
          link
        }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      registration = await prisma.rangkaianListrikRegistration.create({
        data: {
          link
        }
      });
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json(registration);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, link, praktikumType } = await req.json();
    if (!id || !link || !praktikumType) {
      return NextResponse.json({ error: 'ID, link, and praktikumType are required' }, { status: 400 });
    }

    let updated;
    if (praktikumType === 'par') {
      updated = await prisma.parRegistration.update({
        where: { id: parseInt(id) },
        data: { link }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      updated = await prisma.sistemTertanamRegistration.update({
        where: { id: parseInt(id) },
        data: { link }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      updated = await prisma.rangkaianListrikRegistration.update({
        where: { id: parseInt(id) },
        data: { link }
      });
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const praktikumType = searchParams.get('praktikumType');

    if (!praktikumType) {
      return NextResponse.json({ error: 'praktikumType is required' }, { status: 400 });
    }

    let registrations;
    if (praktikumType === 'par') {
      registrations = await prisma.parRegistration.findMany();
    } else if (praktikumType === 'sistem-tertanam') {
      registrations = await prisma.sistemTertanamRegistration.findMany();
    } else if (praktikumType === 'rangkaian-listrik') {
      registrations = await prisma.rangkaianListrikRegistration.findMany();
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json(registrations);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, praktikumType } = await req.json();
    if (!id || !praktikumType) {
      return NextResponse.json({ error: 'ID and praktikumType are required' }, { status: 400 });
    }

    if (praktikumType === 'par') {
      await prisma.parRegistration.delete({
        where: { id: parseInt(id) }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      await prisma.sistemTertanamRegistration.delete({
        where: { id: parseInt(id) }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      await prisma.rangkaianListrikRegistration.delete({
        where: { id: parseInt(id) }
      });
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json({ message: 'Registration deleted successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
