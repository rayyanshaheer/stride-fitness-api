import { prisma } from '../../config/database';
import { NotFoundError } from '../../utils/errors';

export async function updateBasicInfo(userId: string, data: {
  fullName: string;
  dateOfBirth: string;
  country: string;
  city: string;
  gymTravelTime: number;
  gender: string;
}) {
  await prisma.user.update({
    where: { id: userId },
    data: {
      fullName: data.fullName,
      dateOfBirth: new Date(data.dateOfBirth),
      country: data.country,
      city: data.city,
      gymTravelTime: data.gymTravelTime,
      gender: data.gender,
    },
  });
}

export async function updateFitnessGoals(userId: string, data: {
  primaryGoal: string;
  workoutTypes: string[];
}) {
  await prisma.clientProfile.update({
    where: { userId },
    data: {
      primaryGoal: data.primaryGoal,
      workoutTypes: data.workoutTypes,
    },
  });
}

export async function updateBodyMetrics(userId: string, data: {
  currentWeight?: number;
  targetWeight?: number;
  currentBodyFat?: number;
  targetBodyFat?: number;
  heightFt: number;
  heightIn: number;
  activityLevel: string;
}) {
  await prisma.clientProfile.update({
    where: { userId },
    data: {
      currentWeight: data.currentWeight,
      targetWeight: data.targetWeight,
      currentBodyFat: data.currentBodyFat,
      targetBodyFat: data.targetBodyFat,
      heightFt: data.heightFt,
      heightIn: data.heightIn,
      activityLevel: data.activityLevel,
    },
  });
}

export async function updateHealthRestrictions(userId: string, data: {
  hasMedicalConditions: boolean;
  medicalConditions?: string;
  hasInjuries: boolean;
  injuries?: string;
  hasFoodAllergies: boolean;
  foodAllergies?: string;
}) {
  await prisma.clientProfile.update({
    where: { userId },
    data,
  });
}

export async function updateWorkoutPrefs(userId: string, data: {
  preferredDays: string[];
  preferredTimeFrom: string;
  preferredTimeTo: string;
}) {
  await prisma.clientProfile.update({
    where: { userId },
    data: {
      preferredDays: data.preferredDays,
      preferredTimeFrom: data.preferredTimeFrom,
      preferredTimeTo: data.preferredTimeTo,
    },
  });
}

export async function updateNutrition(userId: string, data: {
  dietaryPreference: string;
  avgCalorieIntake?: number;
  avgWaterIntake?: number;
}) {
  await prisma.clientProfile.update({
    where: { userId },
    data,
  });
}

export async function updateTrainerCode(userId: string, data: {
  hasTrainer: boolean;
  trainerCode?: string;
}) {
  if (data.hasTrainer && data.trainerCode) {
    // Verify trainer code exists
    const coach = await prisma.coachProfile.findUnique({
      where: { trainerCode: data.trainerCode },
    });
    if (!coach) throw new NotFoundError('Trainer with that code');

    await prisma.clientProfile.update({
      where: { userId },
      data: {
        trainerCode: data.trainerCode,
        assignedTrainerId: coach.userId,
      },
    });
  }
}

export async function getSuggestedTrainers(userId: string) {
  // TODO: Use client profile for smart matchmaking (goals, location, specializations)
  await prisma.clientProfile.findUnique({ where: { userId } });

  // Basic matchmaking: return all verified coaches for now
  // TODO: Implement scoring algorithm based on goals, location, specializations
  const trainers = await prisma.coachProfile.findMany({
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          avatarUrl: true,
          city: true,
          country: true,
        },
      },
    },
    take: 10,
  });

  return trainers;
}

export async function chooseTrainer(userId: string, trainerId: string) {
  // Verify trainer exists
  const coach = await prisma.coachProfile.findFirst({
    where: { userId: trainerId },
  });
  if (!coach) throw new NotFoundError('Trainer');

  await prisma.clientProfile.update({
    where: { userId },
    data: {
      assignedTrainerId: trainerId,
      onboardingCompleted: true,
    },
  });

  // Create conversation between client and coach
  await prisma.conversation.create({
    data: {
      clientId: userId,
      coachId: trainerId,
    },
  });
}

export async function getOnboardingStatus(userId: string) {
  const profile = await prisma.clientProfile.findUnique({
    where: { userId },
    select: { onboardingCompleted: true, primaryGoal: true, assignedTrainerId: true },
  });
  return profile;
}
