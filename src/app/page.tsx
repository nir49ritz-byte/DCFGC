import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import { events, sponsors } from "@/lib/data";
import { EventCard } from "@/components/event-card";
import { ArrowRight, Calendar, HeartHandshake, Users } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const upcomingEvents = events
    .filter((event) => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  const whyJoinItems = [
    {
      icon: <Calendar className="size-8 text-accent" />,
      title: "Fast Event Updates",
      description: "Get the latest on upcoming games and events instantly.",
    },
    {
      icon: <Users className="size-8 text-accent" />,
      title: "Beginner-Friendly Fun",
      description: "New to the sport? Our community is welcoming to all skill levels.",
    },
    {
      icon: <HeartHandshake className="size-8 text-accent" />,
      title: "Community & Sponsors",
      description: "Connect with fellow players and support our local sponsors.",
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-white py-20 sm:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
            Frisbee Golf in Dubai — Find Your Next Throw
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Upcoming games, RSVP fast, and join a welcoming community.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="/events">See Upcoming Events</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">About the Club <span aria-hidden="true" className="ml-2">→</span></Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section id="upcoming-events" className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center text-foreground sm:text-4xl font-headline">
            Upcoming Events
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          {upcomingEvents.length === 0 && (
             <p className="mt-8 text-center text-muted-foreground">No upcoming events. Check back soon!</p>
          )}
        </div>
      </section>

      <section id="why-join" className="bg-white py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">Why Join DCFGC?</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              Everything you need for a great throw
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {whyJoinItems.map((item) => (
                <div key={item.title} className="flex flex-col items-center text-center">
                  <dt className="flex items-center gap-x-3 text-xl font-semibold leading-7 text-foreground">
                    {item.icon}
                    {item.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                    <p className="flex-auto">{item.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      
      <section id="sponsors" className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold leading-8 text-foreground font-headline">
            Our Valued Sponsors
          </h2>
          <div className="mt-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {sponsors.map((sponsor) => (
                  <CarouselItem key={sponsor.id} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                    <a href={sponsor.website} target="_blank" rel="noopener noreferrer" className="block p-4">
                      <Card className="flex items-center justify-center h-32 hover:shadow-lg transition-shadow">
                        <CardContent className="p-0">
                          <Image
                            src={sponsor.logoUrl}
                            alt={sponsor.name}
                            width={120}
                            height={60}
                            className="object-contain"
                            data-ai-hint="logo"
                          />
                        </CardContent>
                      </Card>
                    </a>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
           <Button asChild size="lg" variant="link" className="text-lg">
              <Link href="/events">See All Events <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
