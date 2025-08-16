'use server';

/**
 * @fileOverview Optimizes image quality for users with low-bandwidth connections.
 *
 * - optimizeImage - A function that optimizes the image quality.
 * - OptimizeImageInput - The input type for the optimizeImage function.
 * - OptimizeImageOutput - The return type for the optimizeImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to be optimized, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  connectionSpeed: z
    .enum(['low', 'medium', 'high'])
    .describe('The user connection speed.'),
});
export type OptimizeImageInput = z.infer<typeof OptimizeImageInputSchema>;

const OptimizeImageOutputSchema = z.object({
  optimizedPhotoDataUri: z
    .string()
    .describe(
      'The optimized photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type OptimizeImageOutput = z.infer<typeof OptimizeImageOutputSchema>;

export async function optimizeImage(input: OptimizeImageInput): Promise<OptimizeImageOutput> {
  return optimizeImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeImagePrompt',
  input: {schema: OptimizeImageInputSchema},
  output: {schema: OptimizeImageOutputSchema},
  prompt: `You are an image optimization expert. Optimize the image for users with low-bandwidth connections, based on their connection speed. Optimize by reducing resolution, changing compression, or other appropriate means to produce visually similar image, but smaller in file size.

Connection Speed: {{{connectionSpeed}}}
Photo: {{media url=photoDataUri}}

Ensure that the optimized image data URI is correctly formatted.`, 
});

const optimizeImageFlow = ai.defineFlow(
  {
    name: 'optimizeImageFlow',
    inputSchema: OptimizeImageInputSchema,
    outputSchema: OptimizeImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
