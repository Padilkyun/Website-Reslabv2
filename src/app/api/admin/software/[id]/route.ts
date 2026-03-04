import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../../lib/auth';
import prisma from '@/lib/prisma';

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const parsedId = parseInt(id);
    if (isNaN(parsedId)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    // Try to delete from each table until one succeeds
    let deleted = false;

    try {
      await prisma.parSoftwareReq.delete({
        where: { id: parsedId }
      });
      deleted = true;
    } catch (error) {
      // Not found in parSoftwareReq, continue
    }

    if (!deleted) {
      try {
        await prisma.sistemTertanamSoftwareReq.delete({
          where: { id: parsedId }
        });
        deleted = true;
      } catch (error) {
        // Not found in sistemTertanamSoftwareReq, continue
      }
    }

    if (!deleted) {
      try {
        await prisma.rangkaianListrikSoftwareReq.delete({
          where: { id: parsedId }
        });
        deleted = true;
      } catch (error) {
        // Not found in rangkaianListrikSoftwareReq
      }
    }

    if (!deleted) {
      return NextResponse.json({ error: 'Software requirement not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Software requirement deleted successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
