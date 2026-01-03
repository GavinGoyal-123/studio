'use client';

import { useState } from 'react';
import type { Job } from '@/lib/data';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, Clock, MapPin } from 'lucide-react';
import { JobDetailsDialog } from './job-details-dialog';

export function JobCard({ job }: { job: Job }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const logo = PlaceHolderImages.find((img) => img.id === job.logo);

  return (
    <>
      <Card
        className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer"
        onClick={() => setIsDialogOpen(true)}
      >
        <CardHeader className="flex flex-row items-start gap-4">
          {logo && (
            <Image
              src={logo.imageUrl}
              alt={`${job.company} logo`}
              width={56}
              height={56}
              className="rounded-lg border"
              data-ai-hint={logo.imageHint}
            />
          )}
          <div className="flex-1">
            <CardTitle className="text-lg font-headline">{job.title}</CardTitle>
            <CardDescription className="flex items-center gap-2 pt-1">
              <Building className="size-4" /> {job.company}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="size-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4" />
            <span>{job.postedDate}</span>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <Badge variant="secondary">{job.type}</Badge>
          <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); setIsDialogOpen(true); }}>
            View Details
          </Button>
        </CardFooter>
      </Card>
      <JobDetailsDialog
        job={job}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </>
  );
}
