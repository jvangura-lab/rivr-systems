import { Link } from "wouter";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container max-w-4xl mx-auto py-16 px-4 md:px-6">
        <h1 className="text-4xl font-bold mb-2">Cookie Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: April 18, 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when you visit a website. They are widely used to make websites work more efficiently and to provide information to the website owners.
            </p>
            <p>
              There are two main types of cookies:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Session Cookies:</strong> These are temporary cookies that are deleted when you close your browser.</li>
              <li><strong>Persistent Cookies:</strong> These remain on your device for a specified period or until you manually delete them.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Cookies We Use</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">2.1 Essential Cookies (Required for Site Function)</h3>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p><strong>Cookie Name:</strong> SIDEBAR_COOKIE_NAME</p>
                <p><strong>Purpose:</strong> Remembers whether the dashboard sidebar is open or closed</p>
                <p><strong>Type:</strong> Persistent Cookie</p>
                <p><strong>Duration:</strong> 30 days</p>
                <p><strong>Data Collected:</strong> Sidebar state (open/closed)</p>
                <p><strong>Required:</strong> No, but improves user experience for dashboard users</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <p><strong>Storage Key:</strong> SIDEBAR_WIDTH_KEY (localStorage)</p>
                <p><strong>Purpose:</strong> Remembers your preferred dashboard sidebar width</p>
                <p><strong>Type:</strong> Browser Local Storage</p>
                <p><strong>Duration:</strong> Until manually cleared</p>
                <p><strong>Data Collected:</strong> Sidebar width in pixels</p>
                <p><strong>Required:</strong> No, but improves user experience for dashboard users</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <p><strong>Storage Key:</strong> "theme" (localStorage)</p>
                <p><strong>Purpose:</strong> Remembers your dark/light mode preference</p>
                <p><strong>Type:</strong> Browser Local Storage</p>
                <p><strong>Duration:</strong> Until manually cleared</p>
                <p><strong>Data Collected:</strong> Theme preference ("dark" or "light")</p>
                <p><strong>Required:</strong> No, but improves user experience</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <p><strong>Storage Key:</strong> "manus-runtime-user-info" (localStorage)</p>
                <p><strong>Purpose:</strong> Stores your authenticated session information</p>
                <p><strong>Type:</strong> Browser Local Storage</p>
                <p><strong>Duration:</strong> Until you log out or clear browser data</p>
                <p><strong>Data Collected:</strong> User ID, email, name, role (only if you log in)</p>
                <p><strong>Required:</strong> Yes, for authenticated features</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Analytics Cookies</h3>
            <div className="p-4 bg-muted rounded-lg">
              <p><strong>Service:</strong> Umami Analytics</p>
              <p><strong>Purpose:</strong> Tracks page views, sessions, referrers, device/browser info, and geographic location to help us understand how visitors use our Site</p>
              <p><strong>Type:</strong> Persistent Cookie (set by analytics script)</p>
              <p><strong>Duration:</strong> 90 days</p>
              <p><strong>Data Collected:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                <li>Page URLs visited</li>
                <li>Session duration</li>
                <li>Referrer (where you came from)</li>
                <li>Device type and browser</li>
                <li>Operating system</li>
                <li>Approximate geographic location (country/city)</li>
                <li>Screen resolution</li>
              </ul>
              <p className="mt-3"><strong>Privacy Note:</strong> Umami does NOT collect personally identifiable information (PII) unless you voluntarily provide it through our contact form or chatbot. No user profiles are created.</p>
              <p className="mt-2"><strong>Opt-Out:</strong> You can opt out by enabling "Do Not Track" in your browser settings.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Third-Party Cookies</h2>
            <p>
              We do NOT use third-party tracking cookies from the following services:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Google Analytics</li>
              <li>Facebook Pixel</li>
              <li>Adobe Analytics</li>
              <li>Amplitude</li>
              <li>Mixpanel</li>
              <li>Segment</li>
              <li>Hotjar</li>
              <li>LinkedIn Insight Tag</li>
              <li>TikTok Pixel</li>
              <li>Microsoft Clarity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. How to Control Cookies</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">4.1 Browser Settings</h3>
            <p>
              Most browsers allow you to control cookies through their settings. You can typically:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Accept or reject all cookies</li>
              <li>Accept only certain types of cookies</li>
              <li>Delete cookies from your device</li>
              <li>Set your browser to alert you when cookies are being sent</li>
            </ul>
            <p className="mt-4">
              For instructions on how to manage cookies in your specific browser, please visit:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/en-us/HT201265" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Apple Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Microsoft Edge</a></li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Do Not Track</h3>
            <p>
              Many browsers include a "Do Not Track" feature. When enabled, this signals to websites that you do not want to be tracked for analytics purposes. We respect the Do Not Track signal and will not load analytics cookies when this feature is enabled.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">4.3 Impact of Disabling Cookies</h3>
            <p>
              If you disable cookies, some features of our Site may not function properly:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Your theme preference (dark/light mode) will not be remembered</li>
              <li>Dashboard sidebar state will not be saved</li>
              <li>If you log in, your session may not persist</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Cookie Consent</h2>
            <p>
              By using our Site, you consent to our use of cookies as described in this Cookie Policy. If you do not consent to our use of cookies, you can disable them through your browser settings or opt out of analytics tracking by enabling "Do Not Track."
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Changes to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in our cookie practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated Cookie Policy on our Site and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Contact Us</h2>
            <p>
              If you have questions about our use of cookies or this Cookie Policy, please contact us at:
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
