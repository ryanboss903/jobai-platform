import { NextResponse } from 'next/server';
import { currentUser, clerkClient } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    const body = await req.json();
    const {
      role,
      targetRole,
      skills,
      onboardingData,
      companyName,
      industry,
      bio,
    } = body;

    const validRole = role === 'EMPLOYER' ? 'EMPLOYER' : role === 'ADMIN' ? 'ADMIN' : 'STUDENT';
    const clerkId = user?.id || `dev_user_${Date.now()}`;
    const email = user?.emailAddresses[0]?.emailAddress || body.email || `user_${Date.now()}@example.com`;
    const name = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || body.name || 'Job AI Learner';

    const dbUser = await prisma.user.upsert({
      where: { clerkId },
      update: {
        role: validRole,
        name,
        email,
        onboarded: true,
        targetRole: targetRole || companyName || industry || null,
        bio: bio || null,
        skills: skills || null,
        onboardingData: onboardingData || body || null,
      },
      create: {
        clerkId,
        role: validRole,
        name,
        email,
        onboarded: true,
        targetRole: targetRole || companyName || industry || null,
        bio: bio || null,
        skills: skills || null,
        onboardingData: onboardingData || body || null,
      },
    });

    if (user?.id) {
      try {
        const client = await clerkClient();
        await client.users.updateUserMetadata(user.id, {
          publicMetadata: {
            role: validRole,
            onboarded: true,
          },
        });
      } catch (clerkErr) {
        console.warn('Clerk metadata update warning:', clerkErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: `Role ${validRole} successfully saved and persisted in database!`,
      user: dbUser,
    });
  } catch (error) {
    console.error('Failed to save user role:', error);
    return NextResponse.json({ error: 'Failed to persist user role' }, { status: 500 });
  }
}
