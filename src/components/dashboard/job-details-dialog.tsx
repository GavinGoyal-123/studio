'use client';

import { useState } from 'react';
import type { Job } from '@/lib/data';
import { userProfile } from '@/lib/data'; // for mock data
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building, Clock, MapPin, Sparkles, LoaderCircle, CheckCircle, XCircle } from 'lucide-react';
import { skillJobMatcher, type SkillJobMatcherOutput } from '@/ai/flows/skill-job-matcher';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

export function JobDetailsDialog({
  job,
  open,
  onOpenChange,
}: {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [matchResult, setMatchResult] = useState<SkillJobMatcherOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCheckMatch = async () => {
    setIsLoading(true);
    setMatchResult(null);
    try {
      const result = await skillJobMatcher({
        skills: userProfile.skills,
        resumeContent: userProfile.resumeText,
        jobDescription: job.description,
      });
      setMatchResult(result);
    } catch (error) {
      console.error('Error matching job:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to analyze job match. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <ScrollArea className="max-h-[80vh]">
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-headline">{job.title}</DialogTitle>
              <DialogDescription className="space-y-2 pt-2">
                <div className="flex items-center gap-2"><Building className="size-4" /> {job.company}</div>
                <div className="flex items-center gap-2"><MapPin className="size-4" /> {job.location}</div>
                <div className="flex items-center gap-2"><Clock className="size-4" /> {job.postedDate}</div>
                <Badge variant="secondary">{job.type}</Badge>
              </DialogDescription>
            </DialogHeader>

            <div className="my-6">
              <h3 className="font-semibold mb-2 font-headline">Job Description</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {job.description}
              </p>
            </div>

            <div className="my-6 p-4 rounded-lg bg-secondary/50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold font-headline text-secondary-foreground">AI Match Analysis</h3>
                  <p className="text-sm text-muted-foreground">See how your profile compares to this job.</p>
                </div>
                <Button onClick={handleCheckMatch} disabled={isLoading}>
                  {isLoading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    <Sparkles className="mr-2" />
                  )}
                  Check Match
                </Button>
              </div>

              {isLoading && (
                  <div className="mt-4 text-center">
                      <p className="text-sm text-muted-foreground">Analyzing your profile against the job description...</p>
                  </div>
              )}

              {matchResult && (
                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-secondary-foreground">Match Score</span>
                      <span className="font-bold text-lg text-primary">{matchResult.matchScore}%</span>
                    </div>
                    <Progress value={matchResult.matchScore} className="h-2" />
                  </div>

                  <div className="flex items-center gap-2">
                    {matchResult.isRecommended ? (
                       <CheckCircle className="size-5 text-green-600" />
                    ) : (
                       <XCircle className="size-5 text-red-600" />
                    )}
                    <span className={`font-semibold ${matchResult.isRecommended ? 'text-green-700' : 'text-red-700'}`}>
                      {matchResult.isRecommended ? 'Recommended' : 'Not a strong match'}
                    </span>
                  </div>

                  <div>
                     <h4 className="font-semibold text-secondary-foreground">Reasoning:</h4>
                     <p className="text-sm text-muted-foreground whitespace-pre-wrap">{matchResult.reasoning}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
              <Button>Apply Now</Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
