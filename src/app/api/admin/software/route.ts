import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../lib/auth';
import prisma from '@/lib/prisma';
import { saveBase64File } from '@/lib/upload';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    if (type) {
      // Fetch software requirements for specific type
      let software;
      if (type === 'par') {
        software = await prisma.parSoftwareReq.findMany({
          orderBy: { createdAt: 'desc' }
        });
      } else if (type === 'sistem-tertanam') {
        software = await prisma.sistemTertanamSoftwareReq.findMany({
          orderBy: { createdAt: 'desc' }
        });
      } else if (type === 'rangkaian-listrik') {
        software = await prisma.rangkaianListrikSoftwareReq.findMany({
          orderBy: { createdAt: 'desc' }
        });
      } else {
        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
      }

      return NextResponse.json(software);
    } else {
      // Fetch all software requirements from separate tables
      const [parSoftware, sistemTertanamSoftware, rangkaianListrikSoftware] = await Promise.all([
        prisma.parSoftwareReq.findMany({
          orderBy: { createdAt: 'desc' }
        }),
        prisma.sistemTertanamSoftwareReq.findMany({
          orderBy: { createdAt: 'desc' }
        }),
        prisma.rangkaianListrikSoftwareReq.findMany({
          orderBy: { createdAt: 'desc' }
        })
      ]);

      // Combine and format the data
      const allSoftware = [
        ...parSoftware.map(s => ({ ...s, praktikumType: 'par' })),
        ...sistemTertanamSoftware.map(s => ({ ...s, praktikumType: 'sistem-tertanam' })),
        ...rangkaianListrikSoftware.map(s => ({ ...s, praktikumType: 'rangkaian-listrik' }))
      ];

      return NextResponse.json(allSoftware);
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

    const { name, link, file, praktikumType } = await req.json();
    if (!name || !praktikumType) {
      return NextResponse.json({ error: 'Name and praktikumType are required' }, { status: 400 });
    }

    let fileUrl = null;
    if (file && typeof file === 'string' && file.startsWith('data:')) {
      fileUrl = await saveBase64File(file, 'zip'); // Assuming software files are zip or exe
    }

    let softwareReq;
    if (praktikumType === 'par') {
      softwareReq = await prisma.parSoftwareReq.create({
        data: {
          name,
          link: link || fileUrl,
          file: fileUrl
        }
      });
    } else if (praktikumType === 'sistem-tertanam') {
      softwareReq = await prisma.sistemTertanamSoftwareReq.create({
        data: {
          name,
          link: link || fileUrl,
          file: fileUrl
        }
      });
    } else if (praktikumType === 'rangkaian-listrik') {
      softwareReq = await prisma.rangkaianListrikSoftwareReq.create({
        data: {
          name,
          link: link || fileUrl,
          file: fileUrl
        }
      });
    } else {
      return NextResponse.json({ error: 'Invalid praktikumType' }, { status: 400 });
    }

    return NextResponse.json(softwareReq);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
