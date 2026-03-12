import { z } from 'zod/v4';

export const basicInfoSchema = z.object({
  fullName: z.string().min(2).max(255),
  dateOfBirth: z.string(),
  country: z.string().max(100),
  city: z.string().max(100),
  gymTravelTime: z.number().min(0).max(240),
  gender: z.enum(['male', 'female']),
});

export const fitnessGoalsSchema = z.object({
  primaryGoal: z.enum(['weight_loss', 'muscle_gain', 'endurance', 'looking_good', 'recovery']),
  workoutTypes: z.array(z.enum(['strength', 'cardio', 'hiit', 'yoga'])).min(1),
});

export const bodyMetricsSchema = z.object({
  currentWeight: z.number().positive().optional(),
  targetWeight: z.number().positive().optional(),
  currentBodyFat: z.number().min(0).max(100).optional(),
  targetBodyFat: z.number().min(0).max(100).optional(),
  heightFt: z.number().min(1).max(9),
  heightIn: z.number().min(0).max(11),
  activityLevel: z.enum(['not_active', 'lightly_active', 'moderately_active', 'very_active']),
});

export const healthRestrictionsSchema = z.object({
  hasMedicalConditions: z.boolean(),
  medicalConditions: z.string().optional(),
  hasInjuries: z.boolean(),
  injuries: z.string().optional(),
  hasFoodAllergies: z.boolean(),
  foodAllergies: z.string().optional(),
});

export const workoutPrefsSchema = z.object({
  preferredDays: z.array(z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])).min(1),
  preferredTimeFrom: z.string(), // HH:mm format
  preferredTimeTo: z.string(),
});

export const nutritionSchema = z.object({
  dietaryPreference: z.enum(['none', 'vegan', 'keto', 'vegetarian']),
  avgCalorieIntake: z.number().positive().optional(),
  avgWaterIntake: z.number().positive().optional(),
});

export const trainerCodeSchema = z.object({
  hasTrainer: z.boolean(),
  trainerCode: z.string().optional(),
});

export const chooseTrainerSchema = z.object({
  trainerId: z.string().uuid(),
});
