import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  try {
    const peminjaman = await prisma.peminjaman.findMany({
      include: {
        user: {
          select: {
            nama: true,
            angkatan: true,
            email: true
          }
        },
        items: {
          include: {
            barang: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(peminjaman);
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

    const body = await req.json();
    const { id, status, returnApprovals } = body;
    if (!id || !status) {
      return NextResponse.json({ error: 'ID and status are required' }, { status: 400 });
    }

    const pid = parseInt(id);
    const existing = await prisma.peminjaman.findUnique({
      where: { id: pid },
      include: { items: { include: { barang: true } } }
    });
    if (!existing) return NextResponse.json({ error: 'Peminjaman not found' }, { status: 404 });

    // Approve: decrement quantities (only if verified)
    if (status === 'approved' && existing.status !== 'approved') {
      if (existing.status !== 'verified') {
        return NextResponse.json({ error: 'Peminjaman must be verified before approval' }, { status: 400 });
      }
      // check availability
      for (const it of existing.items) {
        if ((it.barang.quantity ?? 0) < it.quantity) {
          return NextResponse.json({ error: `Insufficient stock for ${it.barang.name}` }, { status: 400 });
        }
      }

      const tx: any[] = [];
      tx.push(prisma.peminjaman.update({ where: { id: pid }, data: { status } }));
      for (const it of existing.items) {
        tx.push(prisma.barang.update({ where: { id: it.barang.id }, data: { quantity: { decrement: it.quantity } } }));
      }
      const results = await prisma.$transaction(tx);
      const updated = await prisma.peminjaman.findUnique({ where: { id: pid }, include: { items: { include: { barang: true } }, user: true } });
      return NextResponse.json(updated);
    }

    // Admin approves returned items (partial returns)
    // payload: { id, returnApprovals: [{ itemId, approveQuantity }] }
    if (returnApprovals && Array.isArray(returnApprovals)) {
      if (existing.status !== 'return_verified') {
        return NextResponse.json({ error: 'Return must be verified before approval' }, { status: 400 });
      }
      const approvals: { itemId: number; approveQuantity: number }[] = returnApprovals.map((r: any) => ({ itemId: parseInt(r.itemId), approveQuantity: parseInt(r.approveQuantity) }));
      const tx: any[] = [];
      // update each item returnedQuantity and increase barang.quantity
      for (const a of approvals) {
        const item = existing.items.find(i => i.id === a.itemId);
        if (!item) return NextResponse.json({ error: `Item ${a.itemId} not found` }, { status: 404 });
        const remainingToReturn = item.quantity - ((item as any).returnedQuantity ?? 0);
        const toApprove = Math.min(remainingToReturn, a.approveQuantity);
        if (toApprove <= 0) continue;
        // use any cast because Prisma client types may be out of sync with schema here
        tx.push((prisma as any).peminjamanItem.update({ where: { id: a.itemId }, data: { returnedQuantity: { increment: toApprove } } }));
        tx.push(prisma.barang.update({ where: { id: item.barang.id }, data: { quantity: { increment: toApprove } } }));
      }
      // run tx and then determine if all items fully returned
      await prisma.$transaction(tx);
      const updated = await prisma.peminjaman.findUnique({ where: { id: pid }, include: { items: { include: { barang: true } }, user: true } });
      if (!updated) return NextResponse.json({ error: 'Not found after update' }, { status: 500 });
      const allReturned = updated.items.every(i => ((i as any).returnedQuantity ?? 0) >= i.quantity);
      const newStatus = allReturned ? 'returned' : 'partially_returned';
      await prisma.peminjaman.update({ where: { id: pid }, data: { status: newStatus } });
      const final = await prisma.peminjaman.findUnique({ where: { id: pid }, include: { items: { include: { barang: true } }, user: true } });
      return NextResponse.json(final);
    }

    // Other status updates (rejected, return_requested, etc.)
    const peminjaman = await prisma.peminjaman.update({ where: { id: pid }, data: { status } });
    return NextResponse.json(peminjaman);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
