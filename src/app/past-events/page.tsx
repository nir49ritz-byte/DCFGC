import { pastEvents } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Past Event Highlights',
  description: 'A gallery of photos and memories from past Dubai City Frisbee Golf Club events, tournaments, and community gatherings.',
};

export default function PastEventsPage() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
            Past Event Highlights
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A look back at the great times we've had on the course.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {pastEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden group">
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={event.imageUrl}
                    alt={event.title}
                    width={500}
                    height={500}
                    className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={event.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-xl font-semibold text-primary-foreground font-headline">{event.title}</h3>
                    <p className="text-sm text-primary-foreground/80 mt-1">{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
                    <p className="text-sm text-primary-foreground mt-2">{event.caption}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-24 text-center">
          <h2 className="text-2xl font-semibold text-foreground">Want to be in our next gallery?</h2>
          <p className="mt-2 text-muted-foreground">Join us for an upcoming event!</p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/events">View Upcoming Events</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
