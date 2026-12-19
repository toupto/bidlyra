import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_EMAIL } from "@/lib/site";
import "./styles/style.css";
import "./styles/brand.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bidlyra.com"),
  title: "Bidlyra | AI tender assistant for small businesses",
  description: "Bidlyra finds government tenders that fit your business, checks if you are eligible and prepares the bid papers.",
  icons: { icon: { url: "/assets/img/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffcf24",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body data-email={SITE_EMAIL}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
