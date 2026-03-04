import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';
import { saveBase64File } from '@/lib/upload';

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(projects);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, image, date, description, type } = await req.json();
    if (!title || !date || !description || !type) {
      return NextResponse.json({ error: 'Title, date, description, and type are required' }, { status: 400 });
    }

    let imageUrl = image;
    if (image && typeof image === 'string' && image.startsWith('data:')) {
      imageUrl = await saveBase64File(image, 'png');
    }

    const project = await prisma.project.create({
      data: {
        title,
        image: imageUrl,
        date: new Date(date),
        description,
        type
      }
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
