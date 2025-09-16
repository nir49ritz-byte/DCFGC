'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { submitContactForm, type ContactFormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Instagram, Mail } from 'lucide-react';
import type { Metadata } from 'next';

// This is a client component, so we can't export metadata directly.
// We'd set this in a parent layout or the root layout if needed.
// export const metadata: Metadata = {
//   title: 'Contact Us',
//   description: 'Get in touch with the Dubai City Frisbee Golf Club for questions, sponsorship inquiries, or to volunteer.',
// };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export default function ContactPage() {
  const initialState: ContactFormState = { message: '', success: false };
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Success!' : 'Error',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
      if (state.success) {
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a question, a sponsorship idea, or want to volunteer? We'd love to hear from you.
            </p>
            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-accent" />
                <a href="mailto:hello@dubaidiscgolf.com" className="text-lg hover:text-primary">hello@dubaidiscgolf.com</a>
              </div>
              <div className="flex items-center gap-4">
                <Instagram className="h-6 w-6 text-accent" />
                <a href="#" className="text-lg hover:text-primary">@DubaiDiscGolf</a>
              </div>
            </div>
            <div className="mt-12">
                <h3 className="text-2xl font-semibold text-foreground font-headline">Our Main Spot</h3>
                <p className="mt-2 text-muted-foreground">Our default meeting spot is Zabeel Park, easily accessible for everyone.</p>
                <div className="aspect-w-16 aspect-h-9 mt-4 rounded-lg overflow-hidden border">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.428572111586!2d55.29509207593259!3d25.1888496336319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f682d2f7b9451%3A0x1992187532fea327!2sZabeel%20Park!5e0!3m2!1sen!2sae!4v1680000000000" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen={true} 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Zabeel Park Map"
                    ></iframe>
                </div>
            </div>
          </div>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
              <CardDescription>We'll get back to you within 48 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} action={formAction} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">Name</label>
                  <Input id="name" name="name" type="text" required className="mt-1" />
                  {state.errors?.name && <p className="text-sm text-destructive mt-1">{state.errors.name[0]}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">Email</label>
                  <Input id="email" name="email" type="email" required className="mt-1" />
                  {state.errors?.email && <p className="text-sm text-destructive mt-1">{state.errors.email[0]}</p>}
                </div>
                <div>
                  <label htmlFor="reason" className="block text-sm font-medium text-foreground">Reason for contacting</label>
                  <Select name="reason" required>
                    <SelectTrigger id="reason" className="mt-1">
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="General">General Inquiry</SelectItem>
                      <SelectItem value="Sponsorship">Sponsorship</SelectItem>
                      <SelectItem value="Volunteering">Volunteering</SelectItem>
                    </SelectContent>
                  </Select>
                  {state.errors?.reason && <p className="text-sm text-destructive mt-1">{state.errors.reason[0]}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground">Message</label>
                  <Textarea id="message" name="message" required rows={4} className="mt-1" />
                  {state.errors?.message && <p className="text-sm text-destructive mt-1">{state.errors.message[0]}</p>}
                </div>
                <div>
                  <SubmitButton />
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
