export type Event = {
  id: string;
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  mapLink: string;
  summary: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  tags: string[];
};

export type Sponsor = {
  id: string;
  name: string;
  logoUrl: string;
  logoHint: string;
  tier: 'gold' | 'silver' | 'community';
  blurb: string;
  website: string;
};

export type PastEvent = {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  imageHint: string;
  caption: string;
};

const today = new Date();
const getFutureDate = (days: number) => {
  const future = new Date();
  future.setDate(today.getDate() + days);
  return future.toISOString().split('T')[0];
};
const getPastDate = (days: number) => {
  const past = new Date();
  past.setDate(today.getDate() - days);
  return past.toISOString().split('T')[0];
}

export const events: Event[] = [
  {
    id: '1',
    slug: 'weekly-league-zabeel-park',
    title: 'Weekly League @ Zabeel Park',
    date: getFutureDate(7),
    time: '5:00 PM',
    location: 'Zabeel Park, Gate 1',
    mapLink: 'https://maps.google.com/?q=Zabeel+Park',
    summary: 'Join us for our regular weekly league play. All skill levels are welcome. Great for beginners!',
    description: 'Our flagship weekly event. A casual but competitive round of 18 holes. Perfect opportunity to meet other players, learn the game, and enjoy the beautiful Zabeel Park. Please bring your own discs, water, and sunscreen. We will meet near Gate 1.',
    imageUrl: 'https://picsum.photos/seed/event1/600/400',
    imageHint: 'frisbee golf',
    tags: ['League', 'Beginner-Friendly', 'Weekly'],
  },
  {
    id: '2',
    slug: 'doubles-tournament-creek-park',
    title: 'Doubles Tournament @ Creek Park',
    date: getFutureDate(21),
    time: '9:00 AM',
    location: 'Creek Park, Dolphinarium Entrance',
    mapLink: 'https://maps.google.com/?q=Creek+Park+Dubai',
    summary: 'Team up for our monthly doubles tournament. Bring a partner or find one on the day.',
    description: 'A fun "best-shot" doubles tournament. This is a great format for all skill levels as you can rely on your partner. Prizes for the winning team! Entry fee is 20 AED to cover prizes. We will have CTP (Closest to Pin) and Longest Drive challenges.',
    imageUrl: 'https://picsum.photos/seed/event2/600/400',
    imageHint: 'disc golf park',
    tags: ['Tournament', 'Doubles', 'Monthly'],
  },
  {
    id: '3',
    slug: 'sunset-session-kite-beach',
    title: 'Sunset Session @ Kite Beach',
    date: getFutureDate(14),
    time: '6:00 PM',
    location: 'Kite Beach, near Salt',
    mapLink: 'https://maps.google.com/?q=Kite+Beach+Dubai',
    summary: 'Casual throws and good vibes as the sun goes down. We set up a few temporary baskets.',
    description: 'What\'s better than frisbee golf? Frisbee golf on the beach at sunset! This is a very casual event. We will set up a few baskets for putting practice and a mini-course. A great way to wind down the week.',
    imageUrl: 'https://picsum.photos/seed/event3/600/400',
    imageHint: 'beach sunset',
    tags: ['Casual', 'Beach', 'Sunset'],
  },
  {
    id: '4',
    slug: 'beginners-clinic-zabeel-park',
    title: 'Beginner\'s Clinic',
    date: getFutureDate(30),
    time: '10:00 AM',
    location: 'Zabeel Park, Gate 1',
    mapLink: 'https://maps.google.com/?q=Zabeel+Park',
    summary: 'New to the sport? Our club members will teach you the basics of throwing and the rules of the game.',
    description: 'This clinic is designed for absolute beginners. We will cover different types of throws (backhand, forehand, putting) and basic rules and etiquette. We have a limited number of loaner discs available. Please mention if you need one when you RSVP.',
    imageUrl: 'https://picsum.photos/seed/event4/600/400',
    imageHint: 'people playing',
    tags: ['Clinic', 'Beginner-Friendly', 'Free'],
  },
];

export const sponsors: Sponsor[] = [
  {
    id: '1',
    name: 'Dubai Sports Co',
    logoUrl: 'https://picsum.photos/seed/sponsor1/200/100',
    logoHint: 'company logo',
    tier: 'gold',
    blurb: 'Dubai Sports Co is our premier partner, supporting our major tournaments and community outreach programs.',
    website: '#',
  },
  {
    id: '2',
    name: 'Innovate Tech',
    logoUrl: 'https://picsum.photos/seed/sponsor2/200/100',
    logoHint: 'brand logo',
    tier: 'gold',
    blurb: 'Powering our digital presence, Innovate Tech helps us connect with players across the city.',
    website: '#',
  },
  {
    id: '3',
    name: 'Green Earth Foods',
    logoUrl: 'https://picsum.photos/seed/sponsor3/200/100',
    logoHint: 'business logo',
    tier: 'silver',
    blurb: 'Keeping our players hydrated and energized with healthy snacks at every event.',
    website: '#',
  },
  {
    id: '4',
    name: 'City Print Hub',
    logoUrl: 'https://picsum.photos/seed/sponsor4/200/100',
    logoHint: 'tech logo',
    tier: 'silver',
    blurb: 'Providing all our printing needs, from scorecards to event banners.',
    website: '#',
  },
  {
    id: '5',
    name: 'The Local Cafe',
    logoUrl: 'https://picsum.photos/seed/sponsor5/200/100',
    logoHint: 'startup logo',
    tier: 'community',
    blurb: 'Our favorite post-game hangout spot. Club members get a 10% discount!',
    website: '#',
  },
];

export const pastEvents: PastEvent[] = [
    {
        id: '1',
        title: 'Summer Championship',
        date: getPastDate(45),
        imageUrl: 'https://picsum.photos/seed/pastevent1/500/500',
        imageHint: 'winners podium',
        caption: 'Crowning the champions of our biggest tournament of the year.'
    },
    {
        id: '2',
        title: 'Putting Challenge',
        date: getPastDate(30),
        imageUrl: 'https://picsum.photos/seed/pastevent2/500/500',
        imageHint: 'sports action',
        caption: 'Players testing their precision in the chain-slapping contest.'
    },
    {
        id: '3',
        title: 'Club BBQ',
        date: getPastDate(20),
        imageUrl: 'https://picsum.photos/seed/pastevent3/500/500',
        imageHint: 'community gathering',
        caption: 'Good food and great company after a fun round at Creek Park.'
    },
    {
        id: '4',
        title: 'First Timers Day',
        date: getPastDate(15),
        imageUrl: 'https://picsum.photos/seed/pastevent4/500/500',
        imageHint: 'kids playing',
        caption: 'Welcoming a new wave of players to the Dubai frisbee golf scene.'
    },
    {
        id: '5',
        title: 'Zabeel Open',
        date: getPastDate(60),
        imageUrl: 'https://picsum.photos/seed/pastevent5/500/500',
        imageHint: 'aerial view park',
        caption: 'An aerial shot of the action during the Zabeel Open.'
    },
    {
        id: '6',
        title: 'Ace Race',
        date: getPastDate(10),
        imageUrl: 'https://picsum.photos/seed/pastevent6/500/500',
        imageHint: 'disc golf basket',
        caption: 'That beautiful moment when the disc finds the chains.'
    }
];
