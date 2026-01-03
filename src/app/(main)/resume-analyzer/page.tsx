import ResumeAnalyzerClient from '@/components/resume/resume-analyzer-client';

export default function ResumeAnalyzerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Resume Analyzer</h1>
        <p className="text-muted-foreground">
          Get instant, AI-powered feedback on your resume.
        </p>
      </div>
      <ResumeAnalyzerClient />
    </div>
  );
}
