import { internships } from '@/lib/data';
import InternshipBoardClient from '@/components/internships/internship-board-client';

export default function InternshipsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Internships</h1>
        <p className="text-muted-foreground">
          Find hands-on experience to kickstart your career.
        </p>
      </div>
      <InternshipBoardClient internships={internships} />
    </div>
  );
}
