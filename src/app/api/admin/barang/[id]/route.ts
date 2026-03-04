import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../../lib/auth';
import prisma from '../../../../../lib/prisma';
import { saveBase64File } from '../../../../../lib/upload';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const barang = await prisma.barang.findUnique({
      where: { id: parseInt(id) },
      include: {
        category: true
      }
    });

    if (!barang) {
      return NextResponse.json({ error: 'Barang not found' }, { status: 404 });
    }

    return NextResponse.json(barang);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const { name, image, quantity, categoryId } = await req.json();

    let imageUrl = image;
    if (image && typeof image === 'string' && image.startsWith('data:')) {
      imageUrl = await saveBase64File(image, 'png');
    }

    const barang = await prisma.barang.update({
      where: { id: parseInt(id) },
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

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await prisma.barang.delete({
      where: { id: parseInt(id) }
    });

    return NextResponse.json({ message: 'Barang deleted' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
