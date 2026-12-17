import { z } from 'zod';

export const pakshaSchema = z.enum(['Shukla', 'Krishna']);

export const tithiSchema = z.object({
  number: z.number().int().min(1).max(30),
  paksha: pakshaSchema,
  name: z.string().min(1),
  moonImage: z.string().min(1),
  illustration: z.string().min(1),
  description: z.string().min(1),
});

export const tithiListSchema = z.array(tithiSchema).length(30);

export type Paksha = z.infer<typeof pakshaSchema>;
export type Tithi = z.infer<typeof tithiSchema>;
