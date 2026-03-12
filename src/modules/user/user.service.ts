import { prisma } from '../../config/database';
import { NotFoundError } from '../../utils/errors';
import { UpdateProfileInput } from './user.schema';

export async function getUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { clientProfile: true, coachProfile: true },
  });
  if (!user) throw new NotFoundError('User');
  return user;
}

export async function updateUser(userId: string, data: UpdateProfileInput) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      fullName: data.fullName,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      gender: data.gender,
      country: data.country,
      city: data.city,
      gymTravelTime: data.gymTravelTime,
    },
  });
  return user;
}

export async function updateAvatar(userId: string, avatarUrl: string) {
  return prisma.user.update({
    where: { id: userId },
    data: { avatarUrl },
  });
}

export async function deleteUser(userId: string) {
  await prisma.user.delete({ where: { id: userId } });
}
