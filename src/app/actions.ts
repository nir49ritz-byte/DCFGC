"use server";

import { z } from "zod";
import { generateEventSummary as generateEventSummaryFlow } from "@/ai/flows/generate-event-summary";

// Contact Form Action
const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  reason: z.enum(["General", "Sponsorship", "Volunteering"]),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    reason?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    reason: formData.get("reason"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Failed to send message. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Here you would typically send an email, e.g., using Resend, SendGrid, or Nodemailer.
  // For this example, we'll just simulate a successful submission.
  console.log("Contact form submitted successfully:");
  console.log(validatedFields.data);

  return {
    message: "Thanks for reaching out! We’ll reply within 48 hours.",
    success: true,
  };
}


// Event Summary Generator Action
const summaryFormSchema = z.object({
  location: z.string().min(3, "Location is required"),
  attendees: z.string().min(3, "Attendees description is required"),
  facilities: z.string().min(3, "Facilities description is required"),
});

export type SummaryFormState = {
  summary: string | null;
  error: string | null;
};

export async function generateEventSummary(
  prevState: SummaryFormState,
  formData: FormData
): Promise<SummaryFormState> {
  const validatedFields = summaryFormSchema.safeParse({
    location: formData.get("location"),
    attendees: formData.get("attendees"),
    facilities: formData.get("facilities"),
  });

  if (!validatedFields.success) {
    return {
      summary: null,
      error: "Invalid input. Please fill out all fields.",
    };
  }

  try {
    const result = await generateEventSummaryFlow(validatedFields.data);
    if (result.summary) {
      return { summary: result.summary, error: null };
    }
    return { summary: null, error: "Failed to generate summary." };
  } catch (error) {
    console.error(error);
    return { summary: null, error: "An unexpected error occurred." };
  }
}
