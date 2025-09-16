import { events } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  MapPin,
  Tag,
  Share2,
  CalendarPlus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EventCard } from "@/components/event-card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = events.find((e) => e.slug === params.slug);

  if (!event) {
    return {
      title: 'Event Not Found',
    };
  }

  return {
    title: event.title,
    description: event.summary,
    openGraph: {
      title: event.title,
      description: event.summary,
      images: [
        {
          url: event.imageUrl,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = events.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }

  const relatedEvents = events.filter(
    (e) => e.id !== event.id && new Date(e.date) >= new Date()
  ).slice(0, 2);

  const eventDate = new Date(event.date);

  return (
    <div className="bg-white">
      <div className="relative h-64 md:h-96 w-full">
        <Image
          src="https://picsum.photos/seed/eventbanner/1600/600"
          alt={`${event.title} banner`}
          layout="fill"
          objectFit="cover"
          className="bg-muted"
          data-ai-hint="golf course landscape"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container mx-auto -mt-32 relative px-4 pb-24">
        <div className="bg-background rounded-lg shadow-xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h1 className="text-3xl md:text-5xl font-bold font-headline text-foreground">
                {event.title}
              </h1>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-accent" />
                  <span>
                    {eventDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <a
                    href={event.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {event.location}
                  </a>
                </div>
              </div>
              <div className="mt-6 prose prose-lg max-w-none text-foreground">
                <p>{event.description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="md:col-span-1 space-y-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full">
                    RSVP Now
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>RSVP for {event.title}</DialogTitle>
                    <DialogDescription>
                      This will take you to an external site to complete your RSVP. For this demo, no action is taken.
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="w-full">
                  <CalendarPlus className="mr-2 h-4 w-4" /> Add to Calendar
                </Button>
                <Button variant="outline" className="w-full">
                  <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        {relatedEvents.length > 0 && (
          <div className="mt-24">
            <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl font-headline">
              Related Events
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedEvents.map((relatedEvent) => (
                <EventCard key={relatedEvent.id} event={relatedEvent} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
