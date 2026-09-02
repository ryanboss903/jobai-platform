import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(
  req: Request,
  { params }: { params: { certificateId: string } }
) {
  try {
    const certId = params.certificateId;
    if (!certId) {
      return NextResponse.json({ error: 'Certificate ID required' }, { status: 400 });
    }

    const cert = await prisma.certificate.findFirst({
      where: {
        OR: [
          { id: certId },
          { certificateNumber: certId },
        ],
      },
      include: {
        course: {
          select: {
            title: true,
            category: true,
            provider: true,
            durationHours: true,
          },
        },
        user: {
          select: {
            name: true,
            // STRICT PRIVACY: Do NOT select email, phone, or private user details!
          },
        },
      },
    });

    if (!cert) {
      return NextResponse.json({ valid: false, error: 'Certificate not found' }, { status: 404 });
    }

    return NextResponse.json({
      valid: true,
      certificate: {
        id: cert.id,
        certificateNumber: cert.certificateNumber,
        issuedAt: cert.issuedAt,
        averageScore: cert.averageScore || 95,
        recipientName: cert.user?.name || 'Verified Graduate',
        courseTitle: cert.course.title,
        provider: cert.course.provider,
        category: cert.course.category,
        durationHours: cert.course.durationHours,
      },
    });
  } catch (error) {
    console.error('Verify certificate error:', error);
    return NextResponse.json({ error: 'Verification error' }, { status: 500 });
  }
}
