import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '../../../../lib/auth';
import { saveBase64File } from '@/lib/upload';

export async function GET() {
  try {
    const barang = await prisma.barang.findMany({
      include: {
        category: true
      }
    });
    return NextResponse.json(barang);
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

    const { name, image, quantity, categoryId } = await req.json();
    if (!name || !quantity || !categoryId) {
      return NextResponse.json({ error: 'Name, quantity, and categoryId are required' }, { status: 400 });
    }

    let imageUrl = image;
    if (image && typeof image === 'string' && image.startsWith('data:')) {
      imageUrl = await saveBase64File(image, 'png');
    }

    const barang = await prisma.barang.create({
      data: {
        name,
        image: imageUrl,
        quantity: parseInt(quantity),
        categoryId: parseInt(categoryId)
      }
    });

    return NextResponse.json(barang);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
