import { Link } from "wouter";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container max-w-4xl mx-auto py-16 px-4 md:px-6">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: April 18, 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
            <p>
              RIVR Systems ("we," "us," "our," or "Company") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at rivrsystems.com and related subdomains (the "Site").
            </p>
            <p>
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our Site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">2.1 Information You Provide Directly</h3>
            <p>When you use our Site, we may collect information you voluntarily provide, including:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Contact Form Data:</strong> Name, email address, company name, project type, budget range, and project description when you submit our contact form.</li>
              <li><strong>Communication Data:</strong> Any messages, inquiries, or feedback you send to us via email or our contact form.</li>
              <li><strong>Chatbot Interactions:</strong> Messages and questions you submit to our AI chatbot (stored temporarily for conversation context only).</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Information Collected Automatically</h3>
            <p>When you visit our Site, we automatically collect certain information through analytics and cookies:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Analytics Data (Umami):</strong> Page views, session duration, referrer information, device type, browser type, operating system, and approximate geographic location (country/city level).</li>
              <li><strong>Cookies:</strong> We use cookies to remember your theme preference (dark/light mode) and, if applicable, your sidebar preferences in the dashboard.</li>
              <li><strong>Log Data:</strong> Server logs may record your IP address, access time, pages visited, and browser information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Contact Form Processing:</strong> To respond to your inquiry, provide quotes, and schedule discovery calls.</li>
              <li><strong>Analytics & Site Improvement:</strong> To understand how visitors use our Site, identify popular content, and optimize user experience.</li>
              <li><strong>Communication:</strong> To send you project updates, confirmations, and responses to your inquiries.</li>
              <li><strong>Chatbot Functionality:</strong> To provide AI-powered responses to your questions about our services.</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Analytics & Tracking</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">4.1 Umami Analytics</h3>
            <p>
              Our Site uses Umami Analytics, a privacy-focused analytics service hosted by Manus. Umami collects:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Page views and session data</li>
              <li>Referrer information (where you came from)</li>
              <li>Device and browser information</li>
              <li>Approximate geographic location</li>
              <li>Session duration and user flow</li>
            </ul>
            <p className="mt-4">
              <strong>Data Retention:</strong> Umami retains analytics data for 90 days by default. No personally identifiable information (PII) is collected unless you voluntarily provide it through our contact form.
            </p>
            <p>
              <strong>Your Rights:</strong> You can opt out of analytics tracking by using your browser's "Do Not Track" feature, though we cannot guarantee all services will honor this request.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">4.2 No Third-Party Tracking Pixels</h3>
            <p>
              We do NOT use Facebook Pixel, Google Analytics, Adobe Analytics, Amplitude, Mixpanel, Segment, Hotjar, LinkedIn Insight Tag, TikTok Pixel, or Microsoft Clarity on our Site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Cookies</h2>
            <p>We use cookies for the following purposes:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Theme Preference:</strong> To remember your dark/light mode selection (localStorage).</li>
              <li><strong>Dashboard State:</strong> To remember sidebar open/closed state and width preferences (cookie + localStorage).</li>
              <li><strong>Session Management:</strong> To maintain your authenticated session if you access protected areas of our Site.</li>
            </ul>
            <p className="mt-4">
              Most browsers allow you to refuse cookies or alert you when cookies are being sent. You can typically delete cookies through your browser settings. However, refusing cookies may affect the functionality of certain features on our Site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Data Sharing & Disclosure</h2>
            <p>
              We do NOT sell, trade, or rent your personal information to third parties. However, we may share your information in the following limited circumstances:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Service Providers:</strong> With vendors who assist us in operating our Site and providing services (e.g., Formspree for contact form processing).</li>
              <li><strong>Legal Compliance:</strong> When required by law or in response to lawful requests from government authorities.</li>
              <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Your Privacy Rights</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Right to Access:</strong> You can request a copy of the personal data we hold about you.</li>
              <li><strong>Right to Correction:</strong> You can request that we correct inaccurate or incomplete data.</li>
              <li><strong>Right to Deletion:</strong> You can request that we delete your personal data (subject to legal obligations).</li>
              <li><strong>Right to Opt-Out:</strong> You can opt out of marketing communications and analytics tracking.</li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, please contact us at jonas@rivrsystems.com with your request.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Children's Privacy</h2>
            <p>
              Our Site is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will take steps to delete such information and terminate the child's account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. International Data Transfers</h2>
            <p>
              Your information may be transferred to, stored in, and processed in countries other than your country of residence. These countries may have data protection laws that differ from your home country. By using our Site, you consent to the transfer of your information to countries outside your country of residence, which may have different data protection rules.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the updated Privacy Policy on our Site and updating the "Last updated" date. Your continued use of our Site following the posting of revised Privacy Policy means that you accept and agree to the changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, our privacy practices, or wish to exercise your privacy rights, please contact us at:
            </p>
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p><strong>RIVR Systems</strong></p>
              <p>Email: jonas@rivrsystems.com</p>
              <p>Website: rivrsystems.com</p>
            </div>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            <Link href="/">
              <span className="text-primary hover:underline cursor-pointer">← Back to Home</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
