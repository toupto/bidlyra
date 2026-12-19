import LeadForm from "@/components/LeadForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Bidlyra",
  description: "Bidlyra makes tenders easier to read, judge and answer.",
  alternates: {
    canonical: "/about"
  },
  openGraph: {
    title: "About | Bidlyra",
    description: "Bidlyra makes tenders easier to read, judge and answer.",
    type: "website",
    url: "/about",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function AboutPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Public orders should reach small firms too</h1>
          <p className="lead">Bidlyra makes tenders easier to read, judge and answer.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <h2>Why tenders</h2>
          <div className="stackv">
            <p className="lead">Government departments buy almost everything: lights, furniture, food, repairs, software. Small firms can supply much of it.</p>
            <p className="lead">What stops them is rarely the product. It's the hundred-page file, the unfamiliar words and the missing certificate. Software can fix that part.</p>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="head">
            <h2>What we hold ourselves to</h2>
          </div>
          <div className="cols">
            <div>
              <h3>Honest advice</h3>
              <p>If a tender doesn't suit you, we say skip it.</p>
            </div>
            <div>
              <h3>Show the source</h3>
              <p>Every answer points to the page it came from.</p>
            </div>
            <div>
              <h3>Fair bidding only</h3>
              <p>We don't help anyone fake a document or fix a price.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Where we are</h2>
            <p className="lead">We would rather tell you plainly than dress it up.</p>
          </div>
          <div className="cols">
            <div>
              <h3>Now</h3>
              <p>Early access. We are working with a small first group of suppliers and contractors.</p>
            </div>
            <div>
              <h3>Next</h3>
              <p>More state portals, and Gujarati tender reading.</p>
            </div>
            <div>
              <h3>Later</h3>
              <p>Price history to help you quote sensibly.</p>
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
