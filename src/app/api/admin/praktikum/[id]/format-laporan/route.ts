import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    // Find the module and update formatLaporan to null
    const moduleId = parseInt(id);
    const module = await prisma.parModule.findUnique({
      where: { id: moduleId }
    });

    if (!module) {
      const sistemTertanamModule = await prisma.sistemTertanamModule.findUnique({
        where: { id: moduleId }
      });
      if (!sistemTertanamModule) {
        const rangkaianListrikModule = await prisma.rangkaianListrikModule.findUnique({
          where: { id: moduleId }
        });
        if (!rangkaianListrikModule) {
          return NextResponse.json({ error: 'Module not found' }, { status: 404 });
        } else {
          // RangkaianListrikModule does not have formatLaporan field, so we can't update it
          return NextResponse.json({ error: 'Format laporan not applicable for this module type' }, { status: 400 });
        }
      } else {
        // SistemTertanamModule does not have formatLaporan field, so we can't update it
        return NextResponse.json({ error: 'Format laporan not applicable for this module type' }, { status: 400 });
      }
    } else {
      // ParModule does not have formatLaporan field, so we can't update it
      return NextResponse.json({ error: 'Format laporan not applicable for this module type' }, { status: 400 });
    }

    return NextResponse.json({ message: 'Format laporan deleted successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
