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
  title: {
    default: "Welborn Plumbing & Gas",
    template: "%s – Welborn Plumbing & Gas",
  },
  description:
    "Expert plumbing and gas services in Fauquier County, VA. Licensed and insured team serving Remington, Warrenton, Culpeper and surrounding areas since 2020.",
  openGraph: {
    siteName: "Welborn Plumbing & Gas",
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
