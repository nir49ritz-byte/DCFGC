import { EventCard } from "@/components/event-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { events } from "@/lib/data";
import { List, LayoutGrid } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Upcoming Frisbee Golf Events in Dubai',
  description: 'Browse and RSVP for all upcoming frisbee golf events, tournaments, and clinics organized by the Dubai City Frisbee Golf Club.',
};


export default function EventsPage() {
  const upcomingEvents = events
    .filter((event) => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
            Upcoming Events
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find your next game. All skill levels welcome!
          </p>
        </div>

        <div className="mt-12 p-6 border rounded-lg bg-background">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium text-foreground mb-1">Search Events</label>
              <Input id="search" placeholder="Search by name or keyword..." />
            </div>
            <div>
              <label htmlFor="area" className="block text-sm font-medium text-foreground mb-1">Area</label>
              <Select>
                <SelectTrigger id="area">
                  <SelectValue placeholder="All Areas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Areas</SelectItem>
                  <SelectItem value="zabeel">Zabeel Park</SelectItem>
                  <SelectItem value="creek">Creek Park</SelectItem>
                  <SelectItem value="kite">Kite Beach</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-foreground mb-1">Type</label>
              <Select>
                <SelectTrigger id="type">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="league">League</SelectItem>
                  <SelectItem value="tournament">Tournament</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="clinic">Clinic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-12">
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
              <h3 className="text-xl font-semibold text-foreground">No events this week</h3>
              <p className="mt-2 text-muted-foreground">
                Check back soon or follow us on social media for the latest updates.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
