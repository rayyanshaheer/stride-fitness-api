import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.info('🌱 Seeding database...');

  // Create demo coach
  const coach = await prisma.user.upsert({
    where: { email: 'coach@stride.demo' },
    update: {},
    create: {
      email: 'coach@stride.demo',
      role: 'coach',
      fullName: 'Alex Thompson',
      gender: 'male',
      country: 'United States',
      city: 'Los Angeles',
      isActive: true,
    },
  });

  await prisma.coachProfile.upsert({
    where: { userId: coach.id },
    update: {},
    create: {
      userId: coach.id,
      trainerCode: 'ST-DEMO01',
      bio: 'Certified personal trainer with 8+ years of experience in strength training, HIIT, and sports nutrition.',
      specializations: ['strength', 'hiit', 'nutrition'],
      location: 'Los Angeles, CA',
      maxClients: 50,
      isVerified: true,
    },
  });

  // Create demo client
  const client = await prisma.user.upsert({
    where: { email: 'client@stride.demo' },
    update: {},
    create: {
      email: 'client@stride.demo',
      role: 'client',
      fullName: 'Jordan Rivera',
      gender: 'female',
      country: 'United States',
      city: 'San Francisco',
      dateOfBirth: new Date('1995-06-15'),
      gymTravelTime: 20,
      isActive: true,
    },
  });

  await prisma.clientProfile.upsert({
    where: { userId: client.id },
    update: {},
    create: {
      userId: client.id,
      primaryGoal: 'muscle_gain',
      workoutTypes: ['strength', 'hiit'],
      currentWeight: 145,
      targetWeight: 135,
      heightFt: 5,
      heightIn: 6,
      activityLevel: 'moderately_active',
      preferredDays: ['mon', 'wed', 'fri'],
      preferredTimeFrom: '07:00',
      preferredTimeTo: '09:00',
      dietaryPreference: 'none',
      assignedTrainerId: coach.id,
      onboardingCompleted: true,
    },
  });

  // Create a conversation
  const conversation = await prisma.conversation.upsert({
    where: {
      clientId_coachId: { clientId: client.id, coachId: coach.id },
    },
    update: {},
    create: {
      clientId: client.id,
      coachId: coach.id,
      lastMessageAt: new Date(),
    },
  });

  // Create demo workout plan
  const workoutPlan = await prisma.workoutPlan.create({
    data: {
      coachId: coach.id,
      clientId: client.id,
      name: 'Upper Body Strength',
      description: 'Focus on chest, shoulders, and arms',
      scheduledDate: new Date(),
      workoutType: 'gym',
      exercises: {
        create: [
          { name: 'Bench Press', sets: 4, reps: '8-10', orderIndex: 0 },
          { name: 'Overhead Press', sets: 3, reps: '10-12', orderIndex: 1 },
          { name: 'Dumbbell Rows', sets: 3, reps: '12', orderIndex: 2 },
          { name: 'Bicep Curls', sets: 3, reps: '12-15', orderIndex: 3 },
          { name: 'Tricep Dips', sets: 3, reps: '10-12', orderIndex: 4 },
        ],
      },
    },
  });

  // Create demo meal plan
  await prisma.mealPlan.create({
    data: {
      coachId: coach.id,
      clientId: client.id,
      scheduledDate: new Date(),
      meals: {
        create: [
          {
            mealNumber: 1,
            name: 'Protein Oatmeal Bowl',
            description: 'Oats with whey protein, banana, and almonds',
            timeFrom: '07:00',
            timeTo: '07:30',
            orderIndex: 0,
          },
          {
            mealNumber: 2,
            name: 'Grilled Chicken Salad',
            description: 'Mixed greens, grilled chicken breast, avocado, cherry tomatoes',
            timeFrom: '12:00',
            timeTo: '12:30',
            orderIndex: 1,
          },
          {
            mealNumber: 3,
            name: 'Salmon with Sweet Potato',
            description: 'Baked salmon fillet with roasted sweet potato and steamed broccoli',
            timeFrom: '18:00',
            timeTo: '18:30',
            orderIndex: 2,
          },
        ],
      },
    },
  });

  // Create pricing plan
  await prisma.pricingPlan.create({
    data: {
      coachId: coach.id,
      name: 'Pro Training Plan',
      description: 'Personalized training + nutrition coaching',
      price: 149.99,
      billingPeriod: 'monthly',
      sessionsCount: 12,
      pricePerSession: 12.50,
      features: ['Custom workout plans', 'Meal planning', 'Weekly check-ins', 'Chat support'],
      isActive: true,
    },
  });

  console.info('✅ Seed data created successfully');
  console.info(`   Coach: ${coach.email} (Trainer Code: ST-DEMO01)`);
  console.info(`   Client: ${client.email}`);
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
