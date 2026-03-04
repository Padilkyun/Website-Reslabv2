import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import { getUserFromToken } from '../../../lib/auth';

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const user = await getUserFromToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { items, alasan } = await req.json();
    if (!items || !Array.isArray(items)) {
      return NextResponse.json({ error: 'Invalid items' }, { status: 400 });
    }
    if (!alasan || typeof alasan !== 'string' || alasan.trim().length === 0) {
      return NextResponse.json({ error: 'Alasan peminjaman is required' }, { status: 400 });
    }

    // Create peminjaman
    const peminjaman = await prisma.peminjaman.create({
      data: {
        userId: user.id,
        status: 'pending',
        alasan: alasan.trim(),
        items: {
          create: items.map((item: any) => ({
            barangId: item.tool.id,
            quantity: item.quantity
          }))
        }
      }
    });

    return NextResponse.json({ message: 'Peminjaman submitted', peminjaman });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const user = await getUserFromToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const peminjaman = await prisma.peminjaman.findMany({
      where: { userId: user.id },
      include: {
        user: {
          select: { nama: true, angkatan: true, email: true }
        },
        items: {
          include: {
            barang: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    // augment with late flag if more than 11 days since createdAt and still not returned
    const now = new Date();
    const augmented = peminjaman.map(p => {
      const created = new Date(p.createdAt);
      const days = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
      return {
        ...p,
        late: days > 11 && p.status !== 'returned'
      };
    });

    return NextResponse.json(augmented);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });

    const body = await req.json();
    const { id, status } = body;
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const pid = parseInt(id);
    const existing = await prisma.peminjaman.findUnique({ where: { id: pid } });
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    if (existing.userId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    // support per-item return requests: { id, requestReturns: [{ itemId, requestQuantity }] }
    if (body.requestReturns && Array.isArray(body.requestReturns)) {
      const requests: { itemId: number; requestQuantity: number }[] = body.requestReturns.map((r: any) => ({ itemId: parseInt(r.itemId), requestQuantity: parseInt(r.requestQuantity) }));
      const tx: any[] = [];
      for (const r of requests) {
        // ensure the item belongs to this peminjaman and belongs to the user
        const it = await prisma.peminjamanItem.findUnique({ where: { id: r.itemId }, include: { peminjaman: true } });
        if (!it) return NextResponse.json({ error: `Item ${r.itemId} not found` }, { status: 404 });
        if (it.peminjaman.userId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        const maxAllowed = it.quantity - (((it as any).returnRequestedQuantity ?? 0)) - (((it as any).returnedQuantity ?? 0));
        const toRequest = Math.max(0, Math.min(maxAllowed, r.requestQuantity));
        if (toRequest <= 0) continue;
        tx.push((prisma as any).peminjamanItem.update({ where: { id: r.itemId }, data: { returnRequestedQuantity: { increment: toRequest } } }));
      }
      if (tx.length === 0) return NextResponse.json({ error: 'No valid requests' }, { status: 400 });
      await prisma.$transaction(tx);
      const updated = await prisma.peminjaman.findUnique({ where: { id: pid }, include: { items: { include: { barang: true } } } });
      return NextResponse.json(updated);
    }

    // allow user to request return by changing overall status
    if (status) {
      if (status === 'return_requested') {
        const updated = await prisma.peminjaman.update({ where: { id: pid }, data: { status } });
        return NextResponse.json(updated);
      }
      return NextResponse.json({ error: 'Unsupported status change' }, { status: 400 });
    }

    return NextResponse.json({ error: 'ID and status required' }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
