'use server';

import { optimizeImage } from '@/ai/flows/optimize-image-quality';
import { z } from 'zod';

const actionInputSchema = z.object({
  photoDataUri: z.string().refine(s => s.startsWith('data:image/'), 'Must be a data URI for an image.'),
  connectionSpeed: z.enum(['low', 'medium', 'high']),
});

export async function handleOptimizeImage(data: unknown) {
  const parsed = actionInputSchema.safeParse(data);
  if (!parsed.success) {
    return { error: 'Invalid input. Please ensure you have uploaded an image.' };
  }

  try {
    const result = await optimizeImage(parsed.data);
    if(!result.optimizedPhotoDataUri) {
      return { error: 'Optimization failed to return an image.'}
    }
    return { data: result };
  } catch (error) {
    console.error('Image optimization error:', error);
    return { error: 'An unexpected error occurred while optimizing the image.' };
  }
}
