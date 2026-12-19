import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Bidlyra",
  description: "This page does not exist.",
  openGraph: {
    title: "Page not found | Bidlyra",
    description: "This page does not exist.",
    type: "website",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function NotFound() {
  return (
    <>
      <section className="phead">
        <div className="wrap" style={{ minHeight: "56vh", alignContent: "center" }}>
          <h1>This page missed its last date</h1>
          <p className="lead">The page you wanted isn't here. It may have moved.</p>
          <div className="btns"><Link className="btn" href="/">Go to home</Link><Link className="btn line" href="/contact">Contact us</Link></div>
        </div>
      </section>
    </>
  );
}
