import { alumni } from '@/lib/data';
import AlumniNetworkClient from '@/components/alumni/alumni-network-client';

export default function AlumniNetworkPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight">Alumni Network</h1>
        <p className="text-muted-foreground">
          Connect with alumni for mentorship and career advice.
        </p>
      </div>
      <AlumniNetworkClient alumni={alumni} />
    </div>
  );
}
