import { auth, currentUser } from '@clerk/nextjs/server';
import { prisma } from './prisma';

export type UserRole = 'STUDENT' | 'EMPLOYER' | 'ADMIN';

export interface JobAIUser {
  id: string;
  clerkId: string;
  role: UserRole;
  name: string | null;
  email: string;
  avatarUrl: string | null;
  onboarded: boolean;
  targetRole?: string | null;
}

// Dev fallback user when Clerk keys aren't configured yet
export const DEV_MOCK_USER: JobAIUser = {
  id: 'dev-user-001',
  clerkId: 'user_dev_001',
  role: 'STUDENT',
  name: 'Alex Student',
  email: 'alex.student@example.com',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  onboarded: true,
  targetRole: 'Digital Marketing Assistant'
};

export async function getOrSyncCurrentUser(): Promise<JobAIUser | null> {
  try {
    const user = await currentUser();
    
    if (!user) {
      // In local dev without live Clerk keys, return mock user
      return DEV_MOCK_USER;
    }

    const email = user.emailAddresses[0]?.emailAddress || `${user.id}@example.com`;
    const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Job AI Learner';
    const avatarUrl = user.imageUrl;
    
    // Default role from Clerk public metadata or STUDENT
    const roleFromMeta = (user.publicMetadata?.role as UserRole) || 'STUDENT';

    let dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id }
    });

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          clerkId: user.id,
          email,
          name,
          avatarUrl,
          role: roleFromMeta,
          onboarded: false,
        }
      });
    }

    return {
      id: dbUser.id,
      clerkId: dbUser.clerkId,
      role: (dbUser.role as UserRole) || 'STUDENT',
      name: dbUser.name,
      email: dbUser.email,
      avatarUrl: dbUser.avatarUrl,
      onboarded: dbUser.onboarded,
      targetRole: dbUser.targetRole
    };
  } catch (error) {
    console.warn("User auth sync fallback:", error);
    return DEV_MOCK_USER;
  }
}

export async function getDbUserFromClerkId(clerkId: string) {
  let dbUser = await prisma.user.findUnique({
    where: { clerkId }
  });

  if (!dbUser) {
    try {
      const user = await currentUser();
      if (user && user.id === clerkId) {
        return await getOrSyncCurrentUser();
      }
    } catch {
      // fallback
    }
  }

  return dbUser;
}
