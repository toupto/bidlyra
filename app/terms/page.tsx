import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of use | Bidlyra",
  description: "The terms for using Bidlyra.",
  alternates: {
    canonical: "/terms"
  },
  openGraph: {
    title: "Terms of use | Bidlyra",
    description: "The terms for using Bidlyra.",
    type: "website",
    url: "/terms",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function TermsPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Terms of use</h1>
          <p className="lead">Last updated 19 December 2026</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="legal">
            <p>By using this website or the Bidlyra product, you agree to these terms.</p>
            <h2>The service</h2>
            <p>Bidlyra finds government tenders that fit your business, checks if you are eligible and prepares the bid papers. Bidlyra is in early access, so features may change as we improve them.</p>
            <h2>Tender information</h2>
            <p>Bidlyra summarises public tender documents to help you decide. Summaries can contain mistakes, and tenders can change. The official portal is always the final source, and you are responsible for what you submit.</p>
            <h2>Your account</h2>
            <p>Keep your login safe and give us correct details. You are responsible for what happens under your account.</p>
            <h2>Your content</h2>
            <p>What you upload stays yours. You give us permission to process it only to run the service for you.</p>
            <h2>Fair use</h2>
            <ul>
              <li>Don't upload anything you have no right to share.</li>
              <li>Don't try to break, copy or overload the service.</li>
              <li>Don't use it to break the law.</li>
            </ul>
            <h2>Payment</h2>
            <p>Paid plans are billed in advance and GST is added. You can cancel at any time and keep access until the end of the period you paid for.</p>
            <h2>Liability</h2>
            <p>We work to keep the service accurate and available, but can't promise it will be free of errors. To the extent the law allows, our total liability is limited to the fees you paid in the previous three months.</p>
            <h2>Governing law</h2>
            <p>These terms follow the laws of India, and disputes go to the courts of Ahmedabad, Gujarat.</p>
            <h2>Contact</h2>
            <p>Questions about these terms:{" "}<a href="mailto:hello@bidlyra.com">hello@bidlyra.com</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
