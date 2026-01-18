import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const Refund = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Refund Policy | WriteBD - AI Writing Platform Bangladesh</title>
        <meta name="description" content="WriteBD refund policy. 7-day money-back guarantee on all paid subscriptions. Learn about our refund eligibility, process, and how to request a refund." />
        <meta name="keywords" content="WriteBD refund, money back guarantee, subscription refund, WriteBD policy, Bangladesh" />
        <link rel="canonical" href="https://writebd.com/refund" />
        <meta property="og:title" content="Refund Policy | WriteBD" />
        <meta property="og:description" content="7-day money-back guarantee on all paid subscriptions. Learn about our refund policy." />
        <meta property="og:url" content="https://writebd.com/refund" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Header />
      
      <main className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-foreground mb-4">Refund Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 8, 2025</p>
          
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Overview</h2>
              <p className="text-muted-foreground">
                At WriteBD by Start BD, we want you to be completely satisfied with our service. This Refund Policy 
                explains when and how you can receive a refund for your subscription payments.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. 7-Day Money-Back Guarantee</h2>
              <p className="text-muted-foreground">
                We offer a 7-day money-back guarantee on all new paid subscriptions. If you're not 
                satisfied with WriteBD within the first 7 days of your subscription, you can request 
                a full refund with no questions asked.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Eligibility for Refund</h2>
              <p className="text-muted-foreground mb-4">You are eligible for a refund if:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>You request a refund within 7 days of your initial subscription payment</li>
                <li>You have not previously received a refund for WriteBD</li>
                <li>Your account has not been terminated for Terms of Service violations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Non-Refundable Cases</h2>
              <p className="text-muted-foreground mb-4">Refunds are NOT provided for:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Subscription renewals after the first billing cycle</li>
                <li>Requests made after 7 days from the initial payment</li>
                <li>Accounts terminated due to policy violations</li>
                <li>Partial month usage after cancellation</li>
                <li>Promotional or discounted subscriptions (unless otherwise stated)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. How to Request a Refund</h2>
              <p className="text-muted-foreground mb-4">To request a refund:</p>
              <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                <li>Email us at billing@writebd.com with the subject "Refund Request"</li>
                <li>Include your account email and payment reference number</li>
                <li>Briefly explain the reason for your refund request (optional but helpful)</li>
              </ol>
              <p className="text-muted-foreground mt-4">
                We will process your request within 3-5 business days and notify you via email.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Refund Processing</h2>
              <p className="text-muted-foreground">
                Approved refunds will be credited back to your original payment method within 
                5-10 business days. For bKash and Nagad payments, refunds may take up to 14 business days.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Subscription Cancellation</h2>
              <p className="text-muted-foreground">
                If you wish to cancel your subscription without a refund, you can do so at any time 
                through your account settings. Your access will continue until the end of your current 
                billing period.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify this Refund Policy at any time. Changes will be 
                effective upon posting to this page. Your continued use of the Service after 
                any changes indicates acceptance of the new policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about refunds or need assistance, please contact us:<br />
                Email: billing@writebd.com<br />
                WriteBD by Start BD<br />
                Dhaka, Bangladesh<br />
                Hours: Saturday-Thursday, 9am-6pm BST
              </p>
            </section>

            <div className="pt-8 text-center">
              <p className="text-muted-foreground mb-4">Need to request a refund?</p>
              <Button asChild>
                <Link to="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Refund;
