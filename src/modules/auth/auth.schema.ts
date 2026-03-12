import { z } from 'zod/v4';

export const registerProfileSchema = z.object({
  supabaseId: z.string().uuid(),
  email: z.email(),
  role: z.enum(['client', 'coach']),
  fullName: z.string().min(2).max(255),
});

export type RegisterProfileInput = z.infer<typeof registerProfileSchema>;
