import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Bidlyra",
  description: "Start free and pay when you begin bidding regularly.",
  alternates: {
    canonical: "/pricing"
  },
  openGraph: {
    title: "Pricing | Bidlyra",
    description: "Start free and pay when you begin bidding regularly.",
    type: "website",
    url: "/pricing",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function PricingPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Priced for small firms</h1>
          <p className="lead">Start free and pay when you begin bidding regularly.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="plans">
            <div>
              <h2 style={{ fontSize: "1.6rem" }}>Starter</h2>
              <p>Find out what is out there.</p>
              <p className="price">₹0{" "}<small>per month</small></p>
              <ul className="ticks">
                <li>Daily matches for one category</li>
                <li>3 tender summaries a month</li>
                <li>Document locker</li>
              </ul>
              <Link className="btn line" href="/contact">Request access</Link>
            </div>
            <div className="pick">
              <h2 style={{ fontSize: "1.6rem" }}>Business</h2>
              <p>For firms that bid every month.</p>
              <p className="price">₹1,499{" "}<small>per month</small></p>
              <ul className="ticks">
                <li>All categories and states</li>
                <li>30 tender summaries a month</li>
                <li>Eligibility check and form filling</li>
                <li>WhatsApp alerts</li>
                <li>3 team members</li>
              </ul>
              <Link className="btn" href="/contact">Request access</Link>
            </div>
            <div>
              <h2 style={{ fontSize: "1.6rem" }}>Consultant</h2>
              <p>For people who bid for others.</p>
              <p className="price">₹4,999{" "}<small>per month</small></p>
              <ul className="ticks">
                <li>Everything in Business</li>
                <li>Up to 15 client profiles</li>
                <li>100 summaries a month</li>
                <li>Priority support</li>
              </ul>
              <Link className="btn line" href="/contact">Request access</Link>
            </div>
          </div>
          <p className="sample">These are our planned launch prices, before GST. We confirm the final price in writing before you pay anything.</p>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap faq">
          <h2>Pricing questions</h2>
          <div>
            <details open>
              <summary>Do you take a share if we win?</summary>
              <p>No. You pay the monthly price only.</p>
            </details>
            <details>
              <summary>What counts as one summary?</summary>
              <p>One tender, with all its attached files and later corrections.</p>
            </details>
            <details>
              <summary>Can I pay for one month only?</summary>
              <p>Yes. Plans run month to month.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="band brand cta" id="access">
        <div className="wrap">
          <div className="stackv">
            <h2>Find your next order</h2>
            <p className="lead">Share your email and what you supply, and we'll set up your first matches.</p>
          </div>
          <div className="stackv">
            <LeadForm subject="Early access to Bidlyra" className="join">
              <input id="join1" type="email" name="Email" required placeholder="Your work email" aria-label="Your work email" autoComplete="email" /><button className="btn">Request access</button>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
