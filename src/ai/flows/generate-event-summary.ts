'use server';

/**
 * @fileOverview Generates an engaging summary of a frisbee golf event based on its location, expected attendees,
 * and available facilities.
 *
 * - generateEventSummary - A function that generates the event summary.
 * - GenerateEventSummaryInput - The input type for the generateEventSummary function.
 * - GenerateEventSummaryOutput - The return type for the generateEventSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEventSummaryInputSchema = z.object({
  location: z.string().describe('The location of the frisbee golf event.'),
  attendees: z.string().describe('The expected type of attendees for the event (e.g., beginners, families, experienced players).'),
  facilities: z.string().describe('The available facilities at the event location (e.g., restrooms, parking, picnic areas).'),
});
export type GenerateEventSummaryInput = z.infer<typeof GenerateEventSummaryInputSchema>;

const GenerateEventSummaryOutputSchema = z.object({
  summary: z.string().describe('An engaging summary of the frisbee golf event.'),
});
export type GenerateEventSummaryOutput = z.infer<typeof GenerateEventSummaryOutputSchema>;

export async function generateEventSummary(input: GenerateEventSummaryInput): Promise<GenerateEventSummaryOutput> {
  return generateEventSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEventSummaryPrompt',
  input: {schema: GenerateEventSummaryInputSchema},
  output: {schema: GenerateEventSummaryOutputSchema},
  prompt: `You are an expert copywriter specializing in creating engaging summaries for frisbee golf events.

  Based on the provided information, generate a compelling and concise summary that will attract participants.

  Location: {{{location}}}
  Attendees: {{{attendees}}}
  Facilities: {{{facilities}}}

  Summary:`, 
});

const generateEventSummaryFlow = ai.defineFlow(
  {
    name: 'generateEventSummaryFlow',
    inputSchema: GenerateEventSummaryInputSchema,
    outputSchema: GenerateEventSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
