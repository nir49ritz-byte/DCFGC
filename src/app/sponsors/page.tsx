import { sponsors } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Sponsors',
  description: 'Meet the valued sponsors and partners of the Dubai City Frisbee Golf Club. We are grateful for their support of our community.',
};

const SponsorCard = ({ sponsor }: { sponsor: typeof sponsors[0] }) => (
  <Card className="text-center h-full flex flex-col">
    <CardHeader>
      <div className="mx-auto flex items-center justify-center h-24">
        <Image
          src={sponsor.logoUrl}
          alt={`${sponsor.name} logo`}
          width={150}
          height={75}
          className="object-contain"
          data-ai-hint={sponsor.logoHint}
        />
      </div>
      <CardTitle className="pt-4 font-headline">{sponsor.name}</CardTitle>
    </CardHeader>
    <CardContent className="flex-grow">
      <CardDescription>{sponsor.blurb}</CardDescription>
    </CardContent>
    <div className="p-6 pt-0">
        <Button asChild variant="outline">
            <a href={sponsor.website} target="_blank" rel="noopener noreferrer">
                Visit Website <ArrowRight className="ml-2 h-4 w-4" />
            </a>
        </Button>
    </div>
  </Card>
);

const SponsorTier = ({ title, sponsors, className }: { title: string; sponsors: typeof sponsors; className?: string }) => (
  <div className="mb-16">
    <h2 className={`text-3xl font-bold text-center mb-2 font-headline ${className}`}>{title}</h2>
    <p className="text-center text-muted-foreground mb-10">Partners</p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {sponsors.map((sponsor) => (
        <SponsorCard key={sponsor.id} sponsor={sponsor} />
      ))}
    </div>
  </div>
);

export default function SponsorsPage() {
  const goldSponsors = sponsors.filter((s) => s.tier === 'gold');
  const silverSponsors = sponsors.filter((s) => s.tier === 'silver');
  const communitySponsors = sponsors.filter((s) => s.tier === 'community');

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
            Our Sponsors
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We couldn't do it without their amazing support.
          </p>
        </div>

        {goldSponsors.length > 0 && <SponsorTier title="Gold" sponsors={goldSponsors} className="text-yellow-500" />}
        {silverSponsors.length > 0 && <SponsorTier title="Silver" sponsors={silverSponsors} className="text-slate-400" />}
        {communitySponsors.length > 0 && <SponsorTier title="Community" sponsors={communitySponsors} className="text-accent" />}
      
        <div className="mt-24 text-center bg-background p-12 rounded-lg">
          <h2 className="text-2xl font-semibold text-foreground">Interested in Sponsoring?</h2>
          <p className="mt-2 text-muted-foreground">Support a growing community and gain exposure for your brand.</p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/contact">Become a Sponsor</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
