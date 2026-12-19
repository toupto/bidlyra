import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Bidlyra",
  description: "We'll tell you honestly whether Bidlyra can help.",
  alternates: {
    canonical: "/contact"
  },
  openGraph: {
    title: "Contact | Bidlyra",
    description: "We'll tell you honestly whether Bidlyra can help.",
    type: "website",
    url: "/contact",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function ContactPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Tell us what you supply</h1>
          <p className="lead">We'll tell you honestly whether Bidlyra can help.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="stackv">
            <h2>Email us directly</h2>
            <p className="lead"><a href="mailto:hello@bidlyra.com">hello@bidlyra.com</a></p>
            <p>For general questions, early access and demos.</p>
            <p className="lead"><a href="mailto:partners@bidlyra.com">partners@bidlyra.com</a></p>
            <p>For partnerships and integrations.</p>
            <h3 style={{ marginTop: "16px" }}>It helps if you tell us</h3>
            <ul className="ticks">
              <li>Your product or service</li>
              <li>States where you want to work</li>
              <li>Whether you have bid before</li>
            </ul>
            <p>We're based in Ahmedabad, India.</p>
          </div>
          <div className="stackv">
            <h2>Send a message</h2>
            <LeadForm subject="Enquiry for Bidlyra" className="form">
              <div className="two">
                <label className="field" htmlFor="name">Your name<input id="name" name="Name" required autoComplete="name" /></label>
                <label className="field" htmlFor="company">Company<input id="company" name="Company" autoComplete="organization" /></label>
              </div>
              <div className="two">
                <label className="field" htmlFor="email">Email<input id="email" type="email" name="Email" required autoComplete="email" /></label>
                <label className="field" htmlFor="phone">Phone (optional)<input id="phone" type="tel" name="Phone" autoComplete="tel" /></label>
              </div>
              <label className="field" htmlFor="topic">
                What is it about?
                <select id="topic" name="Topic">
                  <option>Early access</option>
                  <option>Product question</option>
                  <option>Pricing</option>
                  <option>Consultant plan</option>
                  <option>Partnership</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="field" htmlFor="message">
                Message
                <textarea id="message" name="Message" required />
              </label>
              <p className="small">We use these details only to reply to you. See our{" "}<Link href="/privacy">privacy policy</Link>.</p>
              <div><button className="btn">Send message</button></div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
