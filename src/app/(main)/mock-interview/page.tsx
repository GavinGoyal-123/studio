import MockInterviewClient from '@/components/mock-interview/mock-interview-client';

export default function MockInterviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Mock Interview</h1>
        <p className="text-muted-foreground">
          Practice your interviewing skills with an AI assistant.
        </p>
      </div>
      <MockInterviewClient />
    </div>
  );
}
