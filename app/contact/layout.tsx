import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Contact Us | Grow Tech Digital Solutions — Madhyamgram, Kolkata (700132)",
  description:
    "Get in touch with Grow Tech Digital Solutions at Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132. Call, WhatsApp (+91 8902709631), or email us for web, app, game development & digital marketing.",
  keywords: [
    "Contact Grow Tech Digital Solutions",
    "Grow Tech Phone Number WhatsApp",
    "Web Developer in Madhyamgram Contact",
    "Software Company Near Katakhal Madhyamgram",
    "Digital Marketing Agency Kolkata 700132 Contact",
    "Grow Tech Address Kolkata",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Grow Tech Digital Solutions | Madhyamgram, Kolkata",
    description:
      "Reach out via WhatsApp, direct call, or email for custom websites, mobile apps, games, and digital marketing.",
    url: "https://digitalsolutions.thegrowtech.in/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
