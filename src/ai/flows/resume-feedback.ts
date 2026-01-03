'use server';
/**
 * @fileOverview Provides AI-driven feedback on resume's content, structure, and keywords.
 *
 * - getResumeFeedback - A function that handles the resume feedback process.
 * - ResumeFeedbackInput - The input type for the getResumeFeedback function.
 * - ResumeFeedbackOutput - The return type for the getResumeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeFeedbackInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be analyzed.'),
  jobDescription: z
    .string()
    .optional()
    .describe('The job description for which the resume is being tailored.'),
});
export type ResumeFeedbackInput = z.infer<typeof ResumeFeedbackInputSchema>;

const ResumeFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI-driven feedback on the resume.'),
});
export type ResumeFeedbackOutput = z.infer<typeof ResumeFeedbackOutputSchema>;

export async function getResumeFeedback(input: ResumeFeedbackInput): Promise<ResumeFeedbackOutput> {
  return resumeFeedbackFlow(input);
}

const resumeFeedbackPrompt = ai.definePrompt({
  name: 'resumeFeedbackPrompt',
  input: {schema: ResumeFeedbackInputSchema},
  output: {schema: ResumeFeedbackOutputSchema},
  prompt: `You are an expert career advisor providing feedback on resumes.

  Analyze the following resume and provide feedback on its content, structure, and keywords.
  Suggest improvements for clarity, conciseness, and impact based on industry standards.

  Resume:
  {{resumeText}}

  {{#if jobDescription}}
  Also, tailor the feedback to this job description:
  {{jobDescription}}
  {{/if}}
  `,
});

const resumeFeedbackFlow = ai.defineFlow(
  {
    name: 'resumeFeedbackFlow',
    inputSchema: ResumeFeedbackInputSchema,
    outputSchema: ResumeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await resumeFeedbackPrompt(input);
    return output!;
  }
);
