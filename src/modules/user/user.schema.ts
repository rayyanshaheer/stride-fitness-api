import { z } from 'zod/v4';

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(255).optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female']).optional(),
  country: z.string().max(100).optional(),
  city: z.string().max(100).optional(),
  gymTravelTime: z.number().min(0).max(240).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
