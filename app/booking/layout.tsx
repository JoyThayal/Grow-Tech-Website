import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Project | Grow Tech Digital Solutions",
  description:
    "Confirm your web development, mobile app, game development, or digital marketing project booking with Grow Tech Digital Solutions.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Book Your Project | Grow Tech Digital Solutions",
    description:
      "Start your next digital project with Grow Tech Digital Solutions in Madhyamgram, Kolkata.",
    url: "https://digitalsolutions.thegrowtech.in/booking",
  },
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
