import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for the Dubai City Frisbee Golf Club.',
};

export default function PrivacyPage() {
    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="prose prose-lg max-w-4xl mx-auto">
                    <h1 className="font-headline">Privacy Policy</h1>
                    <p>
                        This Privacy Policy describes how Dubai City Frisbee Golf Club ("we", "us", or "our") collects, uses, and discloses your information.
                    </p>

                    <h2>1. Information We Collect</h2>
                    <p>
                        We collect information you provide directly to us when you RSVP for an event, contact us, or otherwise communicate with us. The primary piece of information we collect is your name and email address for event management purposes.
                    </p>

                    <h2>2. Use of Information</h2>
                    <p>
                        We use the information we collect to:
                    </p>
                    <ul>
                        <li>Manage event registrations and attendance (RSVPs).</li>
                        <li>Communicate with you about events you have RSVP'd for, including sending updates, reminders, and post-event follow-ups.</li>
                        <li>Respond to your comments, questions, and requests.</li>
                    </ul>
                    <p>
                        Specifically, we use RSVP data only for event management and to send you updates about the specific event you registered for. We do not use this data for general marketing newsletters unless you explicitly opt-in.
                    </p>
                    
                    <h2>3. Sharing of Information</h2>
                    <p>
                        We do not share your personal information with third parties except as necessary to manage our events (e.g., sharing a participant list with a tournament director) or as required by law.
                    </p>

                    <h2>4. Data Retention</h2>
                    <p>
                        We retain your information for as long as necessary to fulfill the purposes outlined in this privacy policy unless a longer retention period is required or permitted by law.
                    </p>

                    <h2>5. Your Rights</h2>
                    <p>
                        In compliance with GDPR and other privacy regulations, you have the right to access, correct, or delete your personal information. If you wish to exercise these rights, please contact us at <a href="mailto:hello@dubaidiscgolf.com">hello@dubaidiscgolf.com</a>.
                    </p>

                    <h2>6. Changes to This Policy</h2>
                    <p>
                        We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page.
                    </p>
                    
                    <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>
        </div>
    );
}
