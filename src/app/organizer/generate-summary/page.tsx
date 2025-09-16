'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateEventSummary, type SummaryFormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : <><Wand2 className="mr-2 h-4 w-4" /> Generate Summary</>}
    </Button>
  );
}

export default function GenerateSummaryPage() {
  const initialState: SummaryFormState = { summary: null, error: null };
  const [state, formAction] = useFormState(generateEventSummary, initialState);
  const [generatedSummary, setGeneratedSummary] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        title: 'Error',
        description: state.error,
        variant: 'destructive',
      });
    }
    if (state.summary) {
      setGeneratedSummary(state.summary);
      toast({
        title: 'Summary Generated!',
        description: 'You can now copy the summary below.',
      });
    }
  }, [state, toast]);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            Event Summary Generator
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Let AI help you write an engaging summary for your next event.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <Card>
            <CardHeader>
              <CardTitle>Event Details</CardTitle>
              <CardDescription>Provide some basic info about the event.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-foreground">Location</label>
                  <Input id="location" name="location" placeholder="e.g., Zabeel Park, near Gate 1" required className="mt-1" />
                </div>
                <div>
                  <label htmlFor="attendees" className="block text-sm font-medium text-foreground">Expected Attendees</label>
                  <Input id="attendees" name="attendees" placeholder="e.g., Beginners, families, experienced players" required className="mt-1" />
                </div>
                <div>
                  <label htmlFor="facilities" className="block text-sm font-medium text-foreground">Available Facilities</label>
                  <Textarea id="facilities" name="facilities" placeholder="e.g., Restrooms, parking, picnic areas, loaner discs available" required rows={3} className="mt-1" />
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
          
          <Card className="bg-white sticky top-24">
            <CardHeader>
              <CardTitle>Generated Summary</CardTitle>
              <CardDescription>Your AI-generated summary will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                readOnly
                value={generatedSummary || "Awaiting generation..."}
                rows={8}
                className="bg-muted"
              />
            </CardContent>
            <CardFooter>
              <Button 
                variant="outline" 
                className="w-full"
                disabled={!generatedSummary}
                onClick={() => {
                  navigator.clipboard.writeText(generatedSummary);
                  toast({ title: 'Copied to clipboard!' });
                }}
              >
                Copy Summary
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
