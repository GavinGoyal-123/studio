'use server';
/**
 * @fileOverview Conducts an AI-powered mock interview.
 *
 * - conductInterview - A function that drives the interview process.
 * - ConductInterviewInput - The input type for the conductInterview function.
 * - ConductInterviewOutput - The return type for the conductInterview function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionAnswerPairSchema = z.object({
  question: z.string().describe('The interview question that was asked.'),
  answer: z.string().describe("The user's answer to the question."),
});
export type QuestionAnswerPair = z.infer<typeof QuestionAnswerPairSchema>;

export const ConductInterviewInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the user/interviewee resume.'),
  jobDescription: z
    .string()
    .describe('The job description for the role the user is interviewing for.'),
  questionAnswerPairs: z
    .array(QuestionAnswerPairSchema)
    .describe('A list of questions that have been asked so far, and the answers given.'),
});
export type ConductInterviewInput = z.infer<typeof ConductInterviewInputSchema>;

export const InterviewFeedbackSchema = z.object({
  critique: z.string().describe('Constructive criticism of the answer. Focus on what could be better.'),
  suggestedImprovement: z.string().describe('A concrete example of a better way to answer the question.'),
});
export type InterviewFeedback = z.infer<typeof InterviewFeedbackSchema>;

export const ConductInterviewOutputSchema = z.object({
  feedback: InterviewFeedbackSchema.nullable().describe(
    "Feedback on the user's most recent answer. This will be null for the first question."
  ),
  nextQuestion: z.string().describe('The next question to ask the user. If the interview is over, this will be an empty string.'),
});
export type ConductInterviewOutput = z.infer<typeof ConductInterviewOutputSchema>;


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
