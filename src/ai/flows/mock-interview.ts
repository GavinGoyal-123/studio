'use server';
/**
 * @fileOverview Conducts an AI-powered mock interview.
 *
 * - conductInterview - A function that drives the interview process.
 */

import { ai } from '@/ai/genkit';
import {
  ConductInterviewInput,
  ConductInterviewInputSchema,
  ConductInterviewOutput,
  ConductInterviewOutputSchema,
} from '@/ai/schemas/mock-interview-schemas';

export async function conductInterview(input: ConductInterviewInput): Promise<ConductInterviewOutput> {
  return conductInterviewFlow(input);
}

const interviewPrompt = ai.definePrompt({
  name: 'interviewPrompt',
  input: { schema: ConductInterviewInputSchema },
  output: { schema: ConductInterviewOutputSchema },
  prompt: `You are an expert interviewer conducting a mock interview.
  Your goal is to help the user practice for a real job interview.

  The user is applying for the following job:
  --- JOB DESCRIPTION ---
  {{jobDescription}}
  --- END JOB DESCRIPTION ---

  Here is the user's resume:
  --- RESUME ---
  {{resumeText}}
  --- END RESUME ---

  You will conduct a 3-question interview.

  Here is the history of the interview so far:
  {{#each questionAnswerPairs}}
  Question: {{this.question}}
  Answer: {{this.answer}}
  ---
  {{/each}}

  INSTRUCTIONS:
  1.  If the 'questionAnswerPairs' array is empty, this is the start of the interview.
      -   Ask the first question. It should be a common opening question like "Tell me about yourself" but tailored to the job description.
      -   Set 'feedback' to null.
      -   Set 'nextQuestion' to the question you generated.

  2.  If the 'questionAnswerPairs' array is NOT empty, this is a continuation of the interview.
      -   Analyze the LAST question and answer pair in the array.
      -   Provide feedback on the user's answer. The critique should be constructive, and the suggested improvement should give a clear, better example. Fill out the 'feedback' object.
      -   If you have already asked 3 questions (i.e., the array has 3 pairs), the interview is over. Set 'nextQuestion' to an empty string.
      -   If you have asked fewer than 3 questions, generate the NEXT question. The questions should escalate in specificity, relating to the user's resume and the job description.
      -   Set 'nextQuestion' to the new question.
  `,
});

const conductInterviewFlow = ai.defineFlow(
  {
    name: 'conductInterviewFlow',
    inputSchema: ConductInterviewInputSchema,
    outputSchema: ConductInterviewOutputSchema,
  },
  async (input) => {
    const { output } = await interviewPrompt(input);
    return output!;
  }
);
