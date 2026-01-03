import type { Alumni } from '@/lib/data';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, GraduationCap, MessageSquare, Briefcase } from 'lucide-react';

export function AlumniCard({ alumni }: { alumni: Alumni }) {
  const avatarImage = PlaceHolderImages.find((img) => img.id === alumni.avatar);

  return (
    <Card className="flex flex-col h-full text-center hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="items-center">
        <Avatar className="h-24 w-24 border-4 border-primary/20">
          {avatarImage && (
            <AvatarImage src={avatarImage.imageUrl} alt={alumni.name} data-ai-hint={avatarImage.imageHint} />
          )}
          <AvatarFallback className="text-3xl">
            {alumni.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <CardTitle className="font-headline text-xl">{alumni.name}</CardTitle>
        <CardDescription className="text-primary font-medium">{alumni.role}</CardDescription>
        <div className="text-sm text-muted-foreground pt-2 space-y-1">
          <div className="flex items-center justify-center gap-2">
            <Building className="size-4" />
            <span>{alumni.company}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Briefcase className="size-4" />
            <span>{alumni.field}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <GraduationCap className="size-4" />
            <span>Class of {alumni.graduationYear}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          <MessageSquare className="mr-2" />
          Connect
        </Button>
      </CardFooter>
    </Card>
  );
}
