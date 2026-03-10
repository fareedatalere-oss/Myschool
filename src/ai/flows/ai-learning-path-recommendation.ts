'use server';
/**
 * @fileOverview An AI agent that provides personalized educational resources and learning path recommendations.
 *
 * - recommendLearningPath - A function that handles the learning path recommendation process.
 * - LearningPathRecommendationInput - The input type for the recommendLearningPath function.
 * - LearningPathRecommendationOutput - The return type for the recommendLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const LearningPathRecommendationInputSchema = z.object({
  userRole: z.string().describe('The role of the user (e.g., "Student", "Teacher", "Visitor").'),
  userCountry: z.string().describe('The country of the user.'),
  userSubjects: z.array(z.string()).describe('A list of subjects the user is interested in.'),
  engagementHistory: z.string().describe('A summary of the user\'s past engagement and content consumption within the "Edu" section.'),
});
export type LearningPathRecommendationInput = z.infer<typeof LearningPathRecommendationInputSchema>;

// Define the output schema
const LearningPathRecommendationOutputSchema = z.object({
  recommendedResources: z.array(z.object({
    title: z.string().describe('The title of the recommended resource.'),
    description: z.string().describe('A brief description of the recommended resource.'),
    url: z.string().optional().describe('An optional URL to access the resource.'),
  })).describe('A list of personalized educational resources.'),
  learningPathDescription: z.string().describe('A detailed textual description of the suggested learning path.'),
});
export type LearningPathRecommendationOutput = z.infer<typeof LearningPathRecommendationOutputSchema>;

// Exported wrapper function
export async function recommendLearningPath(input: LearningPathRecommendationInput): Promise<LearningPathRecommendationOutput> {
  return aiLearningPathRecommendationFlow(input);
}

// Define the prompt
const aiLearningPathRecommendationPrompt = ai.definePrompt({
  name: 'aiLearningPathRecommendationPrompt',
  input: {schema: LearningPathRecommendationInputSchema},
  output: {schema: LearningPathRecommendationOutputSchema},
  prompt: `You are an expert educational advisor for the global 'Myschool' platform. Your goal is to provide personalized learning path recommendations and suggest relevant educational resources based on the user's profile and engagement history.\n\nUser Profile:\n- Role: {{{userRole}}}\n- Country: {{{userCountry}}}\n- Subjects of Interest: {{#each userSubjects}}\n  - {{{this}}}\n{{/each}}\n- Engagement History: {{{engagementHistory}}}\n\nBased on this information, please provide a personalized learning path and suggest specific educational resources. The resources should be highly relevant to the user's subjects of interest and past engagement, taking into account their role. The learning path should be structured, progressive, and clearly outlined for efficient learning towards their goals.\n\nPlease output your response in JSON format according to the provided schema.`,
});

// Define the flow
const aiLearningPathRecommendationFlow = ai.defineFlow(
  {
    name: 'aiLearningPathRecommendationFlow',
    inputSchema: LearningPathRecommendationInputSchema,
    outputSchema: LearningPathRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await aiLearningPathRecommendationPrompt(input);
    return output!;
  }
);
