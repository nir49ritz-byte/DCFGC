import Link from 'next/link';
import { Logo } from '@/components/logo';

const socialLinks = [
  // Add social links here when available
  // { name: 'Instagram', href: '#', icon: ... },
  // { name: 'Email', href: '#', icon: ... },
];

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-2">
                <Logo className="h-12 w-auto" />
                <span className="font-bold text-xl font-headline">Dubai City Frisbee Golf Club</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A welcoming frisbee golf community in Dubai.
            </p>
            <div className="flex space-x-6">
              {/* Social links will go here */}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-foreground">Club</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navLinks.slice(0, 4).map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="text-sm leading-6 text-muted-foreground hover:text-foreground">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-foreground">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                   {navLinks.slice(4).map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="text-sm leading-6 text-muted-foreground hover:text-foreground">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-sm text-muted-foreground xl:text-center">
            &copy; {new Date().getFullYear()} Dubai City Frisbee Golf Club. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
