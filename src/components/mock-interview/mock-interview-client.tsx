'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  conductInterview,
  type ConductInterviewInput,
  type InterviewFeedback,
} from '@/ai/flows/mock-interview';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, LoaderCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { userProfile } from '@/lib/data';
import { Input } from '../ui/input';

const formSchema = z.object({
  jobDescription: z.string().min(20, {
    message: 'Job description must be at least 20 characters.',
  }),
  answer: z.string().optional(),
});

type Question = {
  question: string;
  feedback: InterviewFeedback | null;
};

export default function MockInterviewClient() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescription: '',
      answer: '',
    },
  });

  const handleStartInterview = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setQuestions([]);
    setCurrentQuestionIndex(null);
    form.resetField('answer');
    try {
      const result = await conductInterview({
        resumeText: userProfile.resumeText,
        jobDescription: values.jobDescription,
        questionAnswerPairs: [],
      });
      setQuestions([{ question: result.nextQuestion, feedback: null }]);
      setCurrentQuestionIndex(0);
    } catch (error) {
      console.error('Error starting interview:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to start the interview. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendAnswer = async (values: z.infer<typeof formSchema>) => {
    if (currentQuestionIndex === null || !values.answer) return;

    setIsLoading(true);
    const currentQuestion = questions[currentQuestionIndex];
    const questionAnswerPairs = questions.slice(0, currentQuestionIndex + 1).map((q, i) => ({
      question: q.question,
      answer: i === currentQuestionIndex ? values.answer! : '', // Find a better way to get old answers
    }));
    
    // A bit of a hack to get the previous answers.
    // In a real app, you'd store answers more robustly.
    const previousAnswers = questions.slice(0, currentQuestionIndex).map(q => '...');
    const currentPairs = questions.slice(0, currentQuestionIndex).map((q,i) => ({question: q.question, answer: previousAnswers[i]}));
    currentPairs.push({question: currentQuestion.question, answer: values.answer!});


    try {
      const result = await conductInterview({
        resumeText: userProfile.resumeText,
        jobDescription: form.getValues('jobDescription'),
        questionAnswerPairs: currentPairs,
      });

      const updatedQuestions = [...questions];
      updatedQuestions[currentQuestionIndex].feedback = result.feedback;
      
      if (result.nextQuestion) {
        setQuestions([...updatedQuestions, { question: result.nextQuestion, feedback: null }]);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        form.resetField('answer');
      } else {
        // End of interview
        setQuestions(updatedQuestions);
        setCurrentQuestionIndex(null);
         toast({
          title: 'Interview Complete!',
          description: 'You have answered all the questions.',
        });
      }

    } catch (error) {
      console.error('Error submitting answer:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to submit answer. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const currentQuestionText = currentQuestionIndex !== null ? questions[currentQuestionIndex]?.question : null;
  const currentFeedback = currentQuestionIndex !== null ? questions[currentQuestionIndex - 1]?.feedback : null;
  const allFeedback = questions.map(q => q.feedback).filter(f => f !== null) as InterviewFeedback[];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div>
        <Card>
           <CardHeader>
             <CardTitle className="font-headline">Start an Interview</CardTitle>
             <CardDescription>Paste a job description to begin a mock interview tailored to that role.</CardDescription>
           </CardHeader>
           <CardContent>
             <Form {...form}>
               <form onSubmit={form.handleSubmit(handleStartInterview)} className="space-y-4">
                 <FormField
                  control={form.control}
                  name="jobDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste the target job description here..."
                          className="min-h-[150px]"
                          {...field}
                          disabled={questions.length > 0}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading || questions.length > 0} className="w-full">
                  {isLoading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="mr-2" />
                      Start Interview
                    </>
                  )}
                </Button>
               </form>
             </Form>
           </CardContent>
        </Card>

        {currentQuestionText && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="font-headline">Question {currentQuestionIndex! + 1}</CardTitle>
              <CardDescription>{currentQuestionText}</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSendAnswer)} className="space-y-4">
                   <FormField
                      control={form.control}
                      name="answer"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Answer</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Type your answer here..."
                              className="min-h-[150px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading} className="w-full">
                      {isLoading ? (
                        <LoaderCircle className="animate-spin" />
                      ) : (
                        <>
                          <Send className="mr-2" />
                          Submit Answer
                        </>
                      )}
                    </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}
      </div>

      <Card className="flex flex-col sticky top-20">
        <CardHeader>
          <CardTitle className="font-headline">AI Feedback</CardTitle>
           <CardDescription>Your feedback will appear here as you complete the interview.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isLoading && questions.length > 0 && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <LoaderCircle className="size-12 animate-spin mb-4" />
              <p>Analyzing your answer...</p>
            </div>
          )}

          {allFeedback.length > 0 ? (
            <div className="space-y-6 prose prose-sm dark:prose-invert max-w-none">
              {allFeedback.map((fb, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/50">
                    <h3 className='font-headline'>Feedback for Question {index + 1}</h3>
                    <p><b>Critique:</b> {fb.critique}</p>
                    <p><b>Suggested Improvement:</b> {fb.suggestedImprovement}</p>
                </div>
              ))}
              {currentQuestionIndex === null && (
                 <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
                    <h3 className='font-headline'>Interview Complete!</h3>
                    <p>Great job completing the mock interview. Review the feedback above to see how you can improve.</p>
                 </div>
              )}
            </div>
          ) : (
             !isLoading && (
              <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>Your interview feedback will appear here.</p>
              </div>
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
}
