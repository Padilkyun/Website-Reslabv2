import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../../../lib/prisma';
import { verifyToken } from '../../../../../lib/auth';
import { saveBase64File } from '@/lib/upload';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const { title, file, praktikumType } = await req.json();

    if (!title || !praktikumType) {
      return NextResponse.json({ error: 'Title and praktikumType are required' }, { status: 400 });
    }

    let fileUrl = file;
    if (file && typeof file === 'string' && file.startsWith('data:')) {
      fileUrl = await saveBase64File(file, 'pdf');
    }

    let updated;
    if (praktikumType === 'par') {
      updated = await prisma.parModule.update({
        where: { id: parseInt(id) },
        data: {
          title,
          file: fileUrl
        }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      updated = await prisma.sistemTertanamModule.update({
        where: { id: parseInt(id) },
        data: {
          title,
          file: fileUrl
        }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      updated = await prisma.rangkaianListrikModule.update({
        where: { id: parseInt(id) },
        data: {
          title,
          file: fileUrl
        }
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

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const url = new URL(req.url);
    const praktikumType = url.searchParams.get('praktikumType');

    if (!praktikumType) {
      return NextResponse.json({ error: 'praktikumType query parameter is required' }, { status: 400 });
    }

    if (praktikumType === 'par') {
      await prisma.parModule.delete({
        where: { id: parseInt(id) }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      await prisma.sistemTertanamModule.delete({
        where: { id: parseInt(id) }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      await prisma.rangkaianListrikModule.delete({
        where: { id: parseInt(id) }
      });
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json({ message: 'Praktikum module deleted' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
