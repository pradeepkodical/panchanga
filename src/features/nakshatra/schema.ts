import { z } from 'zod';

export const nakshatraSchema = z.object({
  number: z.number().int().min(1).max(27),
  name: z.string().min(1),
});

export const nakshatraListSchema = z.array(nakshatraSchema).length(27);

export type Nakshatra = z.infer<typeof nakshatraSchema>;
