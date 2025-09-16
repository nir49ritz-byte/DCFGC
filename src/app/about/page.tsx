import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Our Club',
  description: 'Learn about the mission, values, and guidelines of the Dubai City Frisbee Golf Club, a welcoming community for all frisbee golf enthusiasts.',
};


const values = [
    { name: 'Inclusive', description: 'We welcome players of all ages, backgrounds, and skill levels.' },
    { name: 'Beginner-Friendly', description: 'Our community is built on helping new players learn and love the sport.' },
    { name: 'Outdoor Fitness', description: 'We promote a healthy, active lifestyle through the fun of frisbee golf.' },
];

const locations = [
    { name: 'Zabeel Park', description: 'Our primary course, featuring 18 challenging holes in a beautiful setting.', imageUrl: 'https://picsum.photos/seed/zabeelmap/400/300', imageHint: 'park map' },
    { name: 'Creek Park', description: 'A scenic course with water hazards that will test your skills.', imageUrl: 'https://picsum.photos/seed/creekmap/400/300', imageHint: 'city map' },
    { name: 'Kite Beach', description: 'Perfect for casual sunset rounds with temporary baskets and a sea breeze.', imageUrl: 'https://picsum.photos/seed/kitemap/400/300', imageHint: 'beach map' },
];

const guidelines = [
    'Safety First: Always be aware of your surroundings and other park users.',
    'Respect the Course: Leave the park cleaner than you found it. No littering.',
    'Have Fun: At the end of the day, we are here to enjoy the sport and the community.'
]

export default function AboutPage() {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
                        A welcoming frisbee golf community in Dubai.
                    </h1>
                    <p className="mt-6 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Our mission is to grow the sport of frisbee golf in Dubai by providing a fun, inclusive, and safe environment for everyone.
                    </p>
                </div>
            </div>

            <div className="py-16 sm:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 font-headline">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        {values.map((value) => (
                            <div key={value.name}>
                                <h3 className="text-xl font-semibold text-foreground">{value.name}</h3>
                                <p className="mt-2 text-muted-foreground">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="py-16 sm:py-24">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 font-headline">Where We Play</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {locations.map((location) => (
                            <div key={location.name} className="border rounded-lg overflow-hidden">
                                <Image src={location.imageUrl} alt={`Map of ${location.name}`} width={400} height={300} className="w-full h-48 object-cover" data-ai-hint={location.imageHint}/>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-foreground">{location.name}</h3>
                                    <p className="mt-2 text-muted-foreground">{location.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="py-16 sm:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold font-headline">Club Guidelines</h2>
                            <p className="mt-4 text-muted-foreground">To ensure a great experience for everyone, we ask our members to follow a few simple rules.</p>
                            <ul className="mt-6 space-y-4">
                                {guidelines.map((guideline, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                                        <span>{guideline}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="text-center bg-white p-12 rounded-lg shadow-lg">
                            <h3 className="text-2xl font-semibold text-foreground">Want to help out?</h3>
                            <p className="mt-2 text-muted-foreground">We are always looking for volunteers to help organize events and manage the club.</p>
                            <Button asChild size="lg" className="mt-6">
                                <Link href="/contact">Volunteer or Help Organize</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
