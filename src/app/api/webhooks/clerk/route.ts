import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const eventType = payload.type;

    if (eventType === 'user.created' || eventType === 'user.updated') {
      const { id, email_addresses, first_name, last_name, image_url, public_metadata } = payload.data;
      
      const primaryEmail = email_addresses?.[0]?.email_address || `${id}@example.com`;
      const fullName = `${first_name || ''} ${last_name || ''}`.trim() || 'Job AI User';
      const role = public_metadata?.role || 'STUDENT';

      await prisma.user.upsert({
        where: { clerkId: id },
        update: {
          email: primaryEmail,
          name: fullName,
          avatarUrl: image_url,
          role: role,
        },
        create: {
          clerkId: id,
          email: primaryEmail,
          name: fullName,
          avatarUrl: image_url,
          role: role,
        },
      });

      return NextResponse.json({ success: true, message: 'User role synced to database' });
    }

    return NextResponse.json({ success: true, message: 'Event unhandled' });
  } catch (error) {
    console.error('Error handling Clerk webhook:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
