'use strict';
/**
 * @fileOverview Schemas for the mock interview flow.
 *
 * This file defines the data structures (using Zod) and TypeScript types
 * for the inputs and outputs of the mock interview AI flow.
 */

import { z } from 'genkit';

export const QuestionAnswerPairSchema = z.object({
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
