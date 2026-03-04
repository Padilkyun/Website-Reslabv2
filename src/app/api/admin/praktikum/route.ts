import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../lib/auth';
import prisma from '@/lib/prisma';
import { saveBase64File } from '@/lib/upload';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    if (type) {
      // Fetch modules for specific type
      let modules;
      if (type === 'par') {
        modules = await prisma.parModule.findMany({
          orderBy: { createdAt: 'desc' }
        });
      } else if (type === 'sistem-tertanam') {
        modules = await prisma.sistemTertanamModule.findMany({
          orderBy: { createdAt: 'desc' }
        });
      } else if (type === 'rangkaian-listrik') {
        modules = await prisma.rangkaianListrikModule.findMany({
          orderBy: { createdAt: 'desc' }
        });
      } else {
        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
      }

      return NextResponse.json(modules);
    } else {
      // Fetch all praktikum modules from separate tables
      const [parModules, sistemTertanamModules, rangkaianListrikModules] = await Promise.all([
        prisma.parModule.findMany({
          orderBy: { createdAt: 'desc' }
        }),
        prisma.sistemTertanamModule.findMany({
          orderBy: { createdAt: 'desc' }
        }),
        prisma.rangkaianListrikModule.findMany({
          orderBy: { createdAt: 'desc' }
        })
      ]);

      // Combine and format the data to maintain compatibility
      const allModules = [
        ...parModules.map(m => ({ ...m, praktikumType: 'par' })),
        ...sistemTertanamModules.map(m => ({ ...m, praktikumType: 'sistem-tertanam' })),
        ...rangkaianListrikModules.map(m => ({ ...m, praktikumType: 'rangkaian-listrik' }))
      ];

      return NextResponse.json(allModules);
    }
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

    const { title, file, praktikumType } = await req.json();
    if (!title || !praktikumType) {
      return NextResponse.json({ error: 'Title and praktikumType are required' }, { status: 400 });
    }

    let fileUrl = null;
    if (file && typeof file === 'string' && file.startsWith('data:')) {
      fileUrl = await saveBase64File(file, 'pdf');
    }

    let module;
    if (praktikumType === 'par') {
      module = await prisma.parModule.create({
        data: {
          title,
          file: fileUrl
        }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      module = await prisma.sistemTertanamModule.create({
        data: {
          title,
          file: fileUrl
        }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      module = await prisma.rangkaianListrikModule.create({
        data: {
          title,
          file: fileUrl
        }
      });
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json(module);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


