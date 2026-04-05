import { z } from 'zod';
import { CATEGORIES } from '@/constants/categories';

export const eventSchema = z
  .object({
    title: z.string().min(1, 'Le titre est requis'),
    description: z.string().min(1, 'La description est requise'),
    category: z.enum(CATEGORIES as [string, ...string[]], {
      error: 'Catégorie invalide',
    }),
    startDateTime: z.string().min(1, 'La date de début est requise'),
    endDateTime: z.string().optional(),
    locationName: z.string().min(1, 'Le lieu est requis'),
    locationAddress: z.string().optional(),
    organizerName: z.string().min(1, "L'organisateur est requis"),
    capacity: z.string().optional(),
    imageUrl: z.string().optional(),
    tags: z.string().optional(), // comma-separated input
  })
  .refine(
    (data) => {
      if (!data.endDateTime) return true;
      return new Date(data.endDateTime) > new Date(data.startDateTime);
    },
    { message: 'La date de fin doit être après la date de début', path: ['endDateTime'] }
  )
  .refine(
    (data) => {
      if (!data.capacity) return true;
      const n = Number(data.capacity);
      return Number.isInteger(n) && n > 0;
    },
    { message: 'La capacité doit être un entier positif', path: ['capacity'] }
  );

export type EventFormValues = z.infer<typeof eventSchema>;
