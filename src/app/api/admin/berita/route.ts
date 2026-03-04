import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '../../../../lib/auth';
import { saveBase64File } from '@/lib/upload';

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string' || decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const berita = await prisma.berita.findMany({ orderBy: { date: 'desc' } });
    return NextResponse.json(berita, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string' || decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, date, content, image } = await req.json();

    if (!title || !date || !content) {
      return NextResponse.json({ error: 'Title, date, and content are required' }, { status: 400 });
    }

    let imageUrl = image;
    if (image && typeof image === 'string' && image.startsWith('data:')) {
      imageUrl = await saveBase64File(image, 'png');
    }

    const berita = await prisma.berita.create({
      data: { title, date: new Date(date), content, image: imageUrl },
    });

    return NextResponse.json(berita, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
