import LeadForm from "@/components/LeadForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions | Bidlyra",
  description: "How suppliers, contractors, service firms and consultants use Bidlyra.",
  alternates: {
    canonical: "/solutions"
  },
  openGraph: {
    title: "Solutions | Bidlyra",
    description: "How suppliers, contractors, service firms and consultants use Bidlyra.",
    type: "website",
    url: "/solutions",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function SolutionsPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Different firms, the same pile of paper</h1>
          <p className="lead">How suppliers, contractors, service firms and consultants use Bidlyra.</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: "24px" }}>
        <div className="wrap">
          <div className="who" id="suppliers">
            <div className="stackv">
              <h2>MSME suppliers</h2>
              <p className="lead">You make a good product, but selling to government feels like a different language.</p>
            </div>
            <div className="stackv">
              <h3>What changes with Bidlyra</h3>
              <ul className="ticks">
                <li>Plain summary of each tender</li>
                <li>Small-firm benefits pointed out when the tender allows them</li>
                <li>First bid prepared step by step</li>
              </ul>
            </div>
          </div>
          <div className="who" id="contractors">
            <div className="stackv">
              <h2>Contractors</h2>
              <p className="lead">Your engineer spends evenings reading tenders that you were never eligible for.</p>
            </div>
            <div className="stackv">
              <h3>What changes with Bidlyra</h3>
              <ul className="ticks">
                <li>Eligibility checked before anyone reads the full file</li>
                <li>Penalty and payment terms shown early</li>
                <li>All site and bid dates on one calendar</li>
              </ul>
            </div>
          </div>
          <div className="who" id="services">
            <div className="stackv">
              <h2>Service firms</h2>
              <p className="lead">Service tenders score you on experience and papers, and one missing proof costs marks.</p>
            </div>
            <div className="stackv">
              <h3>What changes with Bidlyra</h3>
              <ul className="ticks">
                <li>See how marks will be given</li>
                <li>Match past work to each scoring line</li>
                <li>Reuse approved write-ups</li>
              </ul>
            </div>
          </div>
          <div className="who" id="consultants">
            <div className="stackv">
              <h2>Tender consultants</h2>
              <p className="lead">You track dates and certificates for many clients across sheets and chats.</p>
            </div>
            <div className="stackv">
              <h3>What changes with Bidlyra</h3>
              <ul className="ticks">
                <li>Separate space for each client</li>
                <li>Expiry reminders for every certificate</li>
                <li>Faster first drafts for your review</li>
              </ul>
            </div>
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
