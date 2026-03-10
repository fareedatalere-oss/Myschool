'use server';
/**
 * @fileOverview A Genkit flow for summarizing educational content.
 *
 * - educationalContentSummarizer - A function that generates a concise summary of educational content.
 * - EducationalContentSummarizerInput - The input type for the educationalContentSummarizer function.
 * - EducationalContentSummarizerOutput - The return type for the educationalContentSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EducationalContentSummarizerInputSchema = z.object({
  content: z.string().describe('The educational content to be summarized.'),
});
export type EducationalContentSummarizerInput = z.infer<
  typeof EducationalContentSummarizerInputSchema
>;

const EducationalContentSummarizerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the educational content.'),
});
export type EducationalContentSummarizerOutput = z.infer<
  typeof EducationalContentSummarizerOutputSchema
>;

const summarizeEducationalContentPrompt = ai.definePrompt({
  name: 'summarizeEducationalContentPrompt',
  input: {schema: EducationalContentSummarizerInputSchema},
  output: {schema: EducationalContentSummarizerOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing educational content.
Your goal is to provide a concise and clear summary that captures the main points of the provided text.

Summarize the following educational content:

Content: {{{content}}}`,
});

const educationalContentSummarizerFlow = ai.defineFlow(
  {
    name: 'educationalContentSummarizerFlow',
    inputSchema: EducationalContentSummarizerInputSchema,
    outputSchema: EducationalContentSummarizerOutputSchema,
  },
  async (input) => {
    const {output} = await summarizeEducationalContentPrompt(input);
    return output!;
  }
);

export async function educationalContentSummarizer(
  input: EducationalContentSummarizerInput
): Promise<EducationalContentSummarizerOutput> {
  return educationalContentSummarizerFlow(input);
}
