import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for the Dubai City Frisbee Golf Club.',
};

export default function TermsPage() {
    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="prose prose-lg max-w-4xl mx-auto">
                    <h1 className="font-headline">Terms of Service</h1>
                    <p>
                        Welcome to the Dubai City Frisbee Golf Club website. By accessing our website and participating in our events, you agree to these terms of service.
                    </p>
                    
                    <h2>1. Website Use</h2>
                    <p>
                        The content and services on this website are for your personal and non-commercial use. You may not modify, copy, distribute, or sell any information obtained from this website.
                    </p>
                    
                    <h2>2. Event Participation</h2>
                    <p>
                        By participating in any event organized by the Dubai City Frisbee Golf Club, you agree to the following:
                    </p>
                    <ul>
                        <li><strong>Assumption of Risk:</strong> You acknowledge that frisbee golf is an outdoor activity that involves inherent risks, including but not limited to, slips, falls, and injuries from thrown discs or natural obstacles. You voluntarily assume all risks associated with participation.</li>
                        <li><strong>Code of Conduct:</strong> You agree to abide by the club's guidelines, which emphasize safety, respect for other players and park users, and care for the environment.</li>
                        <li><strong>Liability Waiver:</strong> To the fullest extent permitted by law, you agree to release and hold harmless the Dubai City Frisbee Golf Club, its organizers, and volunteers from any and all liability for any injuries or damages sustained during an event.</li>
                    </ul>
                    
                    <h2>3. User Content</h2>
                    <p>
                        If you submit content to us (e.g., photos or testimonials), you grant us a non-exclusive, royalty-free license to use, reproduce, and publish that content in connection with the club's activities.
                    </p>
                    
                    <h2>4. Limitation of Liability</h2>
                    <p>
                        The information on this website is provided "as is" without any warranties. We are not liable for any damages arising from the use of this website or participation in our events.
                    </p>
                    
                    <h2>5. Changes to These Terms</h2>
                    <p>
                        We may update these terms from time to time. Your continued use of the site and participation in events after any changes constitutes your acceptance of the new terms.
                    </p>
                    
                    <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>
        </div>
    );
}
