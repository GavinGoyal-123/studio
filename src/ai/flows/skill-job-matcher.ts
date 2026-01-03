'use server';

/**
 * @fileOverview AI-powered tool to match user skills with suitable job opportunities based on their profile and resume content.
 *
 * - skillJobMatcher - A function that handles the job matching process.
 * - SkillJobMatcherInput - The input type for the skillJobMatcher function.
 * - SkillJobMatcherOutput - The return type for the skillJobMatcher function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillJobMatcherInputSchema = z.object({
  skills: z
    .string()
    .describe('A comma-separated list of the user\u2019s skills.'),
  resumeContent: z.string().describe('The text content of the user\u2019s resume.'),
  jobDescription: z.string().describe('The text content of the job description.'),
});
export type SkillJobMatcherInput = z.infer<typeof SkillJobMatcherInputSchema>;

const SkillJobMatcherOutputSchema = z.object({
  matchScore: z
    .number()
    .describe(
      'A numerical score (0-100) indicating how well the user\u2019s skills and resume match the job description.'
    ),
  reasoning: z
    .string()
    .describe(
      'An explanation of why the user\u2019s skills and resume are or are not a good match for the job description.'
    ),
  isRecommended: z
    .boolean()
    .describe(
      'If the job is a good fit for the user based on the skills and resume then the job should be recommended.'
    ),
});
export type SkillJobMatcherOutput = z.infer<typeof SkillJobMatcherOutputSchema>;

export async function skillJobMatcher(input: SkillJobMatcherInput): Promise<SkillJobMatcherOutput> {
  return skillJobMatcherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillJobMatcherPrompt',
  input: {schema: SkillJobMatcherInputSchema},
  output: {schema: SkillJobMatcherOutputSchema},
  prompt: `You are an AI-powered career advisor. You will analyze the user's skills and resume content to determine if they are a good fit for the job description provided. Your response should have a field called matchScore which indicates the percentage match between the user's skills and experience and the job description. It should also contain a reasoning field where you detail what skills and experience overlaps with the job description and what skills and experience are missing. Finally, it should also have an isRecommended boolean field that describes whether or not the job is a good fit for the user.

Skills: {{{skills}}}
Resume Content: {{{resumeContent}}}
Job Description: {{{jobDescription}}}`,
});

const skillJobMatcherFlow = ai.defineFlow(
  {
    name: 'skillJobMatcherFlow',
    inputSchema: SkillJobMatcherInputSchema,
    outputSchema: SkillJobMatcherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
