import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FrisbeeIcon } from '@/components/icons';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-white px-4 py-16 text-center">
      <div className="flex flex-col items-center">
        <FrisbeeIcon className="h-16 w-16 text-primary animate-spin [animation-duration:3s]" />
        <h1 className="mt-8 text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
          Out of Bounds!
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Oops! That page flew a little too far off the fairway.
        </p>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link href="/events">View Upcoming Events</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
