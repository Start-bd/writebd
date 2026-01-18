import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Cookie Policy | WriteBD by Start BD - AI Writing Platform</title>
        <meta name="description" content="WriteBD Cookie Policy. Learn about how we use cookies and similar technologies to improve your experience on our AI writing platform." />
        <meta name="keywords" content="WriteBD cookies, cookie policy, GDPR, privacy, AI writing platform, Bangladesh" />
        <link rel="canonical" href="https://writebd.com/cookies" />
        <meta property="og:title" content="Cookie Policy | WriteBD by Start BD" />
        <meta property="og:description" content="Learn about how WriteBD uses cookies and your choices regarding them." />
        <meta property="og:url" content="https://writebd.com/cookies" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Header />
      
      <main className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-foreground mb-4">Cookie Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: January 18, 2026</p>
          
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. What Are Cookies?</h2>
              <p className="text-muted-foreground">
                Cookies are small text files that are placed on your device when you visit a website. 
                They are widely used to make websites work more efficiently, provide a better user experience, 
                and give website owners useful information about how their site is being used.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. How We Use Cookies</h2>
              <p className="text-muted-foreground mb-4">WriteBD by Start BD uses cookies for the following purposes:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly, including authentication and security</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences, such as language choice</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
                <li><strong>Performance Cookies:</strong> Collect information about how you use our website to improve performance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Types of Cookies We Use</h2>
              
              <div className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Strictly Necessary Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    These cookies are essential for you to browse the website and use its features. 
                    Without these cookies, services like user authentication cannot be provided.
                  </p>
                </div>
                
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Functional Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    These cookies allow the website to remember choices you make (such as your preferred language) 
                    and provide enhanced, more personal features.
                  </p>
                </div>
                
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Analytics Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    These cookies collect information about how visitors use our website, such as which pages 
                    are visited most often. This data helps us improve how our website works.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Your Cookie Choices</h2>
              <p className="text-muted-foreground mb-4">
                You have several options for managing cookies:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li><strong>Browser Settings:</strong> Most browsers allow you to refuse cookies or alert you when cookies are being sent</li>
                <li><strong>Cookie Preferences:</strong> You can manage your cookie preferences through our cookie consent banner</li>
                <li><strong>Opt-Out Links:</strong> For analytics cookies, you can opt-out through third-party opt-out mechanisms</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                Please note that disabling certain cookies may affect the functionality of our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Third-Party Cookies</h2>
              <p className="text-muted-foreground">
                Some cookies on our website are set by third-party services that appear on our pages. 
                We do not control the dissemination of these cookies. You should check the third-party 
                websites for more information about these cookies and how to manage them.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. GDPR Compliance</h2>
              <p className="text-muted-foreground mb-4">
                In accordance with the General Data Protection Regulation (GDPR), we:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Obtain your consent before placing non-essential cookies</li>
                <li>Provide clear information about what cookies we use and why</li>
                <li>Allow you to withdraw your consent at any time</li>
                <li>Store your cookie preferences for future visits</li>
                <li>Ensure third-party cookie providers are GDPR compliant</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Cookie Retention</h2>
              <p className="text-muted-foreground">
                The length of time a cookie remains on your device depends on whether it is a "persistent" 
                or "session" cookie. Session cookies are deleted when you close your browser. Persistent 
                cookies remain until they expire or you delete them. Our persistent cookies typically 
                expire within 1 year.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Updates to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Cookie Policy from time to time to reflect changes in our practices 
                or for other operational, legal, or regulatory reasons. We encourage you to review this 
                page periodically for the latest information on our cookie practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about our use of cookies, please contact us at:<br />
                Email: privacy@writebd.com<br />
                WriteBD by Start BD<br />
                Dhaka, Bangladesh
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CookiePolicy;
