import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | Bidlyra",
  description: "What Bidlyra collects, why, and your choices.",
  alternates: {
    canonical: "/privacy"
  },
  openGraph: {
    title: "Privacy policy | Bidlyra",
    description: "What Bidlyra collects, why, and your choices.",
    type: "website",
    url: "/privacy",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function PrivacyPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Privacy policy</h1>
          <p className="lead">Last updated 19 December 2026</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="legal">
            <p>This policy explains what Bidlyra collects, why, and the choices you have. It covers this website and the Bidlyra product.</p>
            <h2>What we collect</h2>
            <ul>
              <li>Contact details you give us: name, email, phone and company.</li>
              <li>Business details such as GST number, turnover and certificates you upload.</li>
              <li>Tenders you save and bids you prepare.</li>
              <li>Basic technical logs, such as device type and error reports, needed to keep the service running.</li>
            </ul>
            <h2>How we use it</h2>
            <ul>
              <li>To provide the service you asked for.</li>
              <li>To reply to you and send service messages.</li>
              <li>To find and fix problems.</li>
              <li>To improve accuracy, only with your permission. You can say no and still use the product.</li>
            </ul>
            <h2>What we don't do</h2>
            <ul>
              <li>We don't sell your data.</li>
              <li>We don't show your data to other customers.</li>
              <li>We don't use your files to train models without your permission.</li>
            </ul>
            <h2>Who can see it</h2>
            <p>Our team, when needed to support you, and the hosting and messaging providers that run the service for us. We may also share data when the law requires it.</p>
            <h2>How long we keep it</h2>
            <p>For as long as you use the service. Ask us to delete your account and we will remove your data, except records we must keep by law.</p>
            <h2>Your choices</h2>
            <p>You can ask to see, correct, export or delete your personal data, or withdraw consent, under India's Digital Personal Data Protection Act, 2023. Write to{" "}<a href="mailto:hello@bidlyra.com">hello@bidlyra.com</a>.</p>
            <h2>Changes</h2>
            <p>If we change this policy in a way that affects you, we will update the date above and tell active customers by email.</p>
          </div>
        </div>
      </section>
    </>
  );
}
