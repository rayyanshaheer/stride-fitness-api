import { prisma } from '../../config/database';
import { ConflictError } from '../../utils/errors';
import { RegisterProfileInput } from './auth.schema';

function generateTrainerCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'ST-';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function registerProfile(input: RegisterProfileInput) {
  // Check if user already exists
  const existing = await prisma.user.findUnique({ where: { id: input.supabaseId } });
  if (existing) {
    throw new ConflictError('User profile already exists');
  }

  const user = await prisma.user.create({
    data: {
      id: input.supabaseId,
      email: input.email,
      role: input.role,
      fullName: input.fullName,
    },
  });

  // Create role-specific profile
  if (input.role === 'client') {
    await prisma.clientProfile.create({
      data: { userId: user.id },
    });
  } else {
    await prisma.coachProfile.create({
      data: {
        userId: user.id,
        trainerCode: generateTrainerCode(),
      },
    });
  }

  return user;
}

export async function getUserProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      clientProfile: true,
      coachProfile: true,
    },
  });

  return user;
}
