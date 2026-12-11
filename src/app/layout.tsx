import type { Metadata } from "next";
import { Raleway, Rubik } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Welborn Plumbing & Gas | Expert Plumbing in Fauquier County, VA",
  description:
    "Licensed and insured plumbing and gas services in Fauquier County, VA and surrounding areas.",
  openGraph: {
    title: "Welborn Plumbing & Gas",
    description:
      "Expert plumbing solutions serving Fauquier County, VA and the surrounding areas.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${rubik.variable}`}>{children}</body>
    </html>
  );
}
