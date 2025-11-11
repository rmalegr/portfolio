'use server';

/**
 * @fileOverview AI tool that suggests improvements to project descriptions, skill descriptions, or menu text.
 *
 * - enhanceDescription - A function that enhances the given description.
 * - EnhanceDescriptionInput - The input type for the enhanceDescription function.
 * - EnhanceDescriptionOutput - The return type for the enhanceDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceDescriptionInputSchema = z.object({
  text: z.string().describe('The text to be enhanced, such as a project description, skill description, or menu text.'),
});
export type EnhanceDescriptionInput = z.infer<typeof EnhanceDescriptionInputSchema>;

const EnhanceDescriptionOutputSchema = z.object({
  enhancedText: z.string().describe('The enhanced text suggestion.'),
});
export type EnhanceDescriptionOutput = z.infer<typeof EnhanceDescriptionOutputSchema>;

export async function enhanceDescription(input: EnhanceDescriptionInput): Promise<EnhanceDescriptionOutput> {
  return enhanceDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceDescriptionPrompt',
  input: {schema: EnhanceDescriptionInputSchema},
  output: {schema: EnhanceDescriptionOutputSchema},
  prompt: `You are an AI assistant specialized in enhancing text for portfolios to better showcase accomplishments and attract potential clients.

  Please provide an enhanced version of the following text:
  {{text}}
  
  Focus on making the text more compelling, clear, and professional. Highlight key achievements and skills. The enhanced text should be suitable for use in a professional portfolio.
  The enhanced text should be no more than 100 words.
  `,
});

const enhanceDescriptionFlow = ai.defineFlow(
  {
    name: 'enhanceDescriptionFlow',
    inputSchema: EnhanceDescriptionInputSchema,
    outputSchema: EnhanceDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
