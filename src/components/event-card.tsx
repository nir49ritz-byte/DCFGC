import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Event } from "@/lib/data";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date);
  const day = eventDate.toLocaleDateString('en-US', { day: '2-digit' });
  const month = eventDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-transform transform hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="p-0 relative">
        <Link href={`/events/${event.slug}`} className="block">
          <Image
            src={event.imageUrl}
            alt={event.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={event.imageHint}
          />
        </Link>
        <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm rounded-md p-2 text-center shadow-lg">
          <p className="text-sm font-bold text-primary">{month}</p>
          <p className="text-2xl font-bold text-foreground">{day}</p>
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="text-xl font-headline leading-tight mb-2">
            <Link href={`/events/${event.slug}`} className="hover:text-primary transition-colors">
              {event.title}
            </Link>
        </CardTitle>
        <p className="text-muted-foreground text-sm mb-4">{event.summary}</p>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" />
            <span>{eventDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-accent" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-accent" />
            <span>{event.location}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full">
          <Link href={`/events/${event.slug}`}>View Event <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
