import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Brady Stevens | Firefighter II & EMT",
  description:
    "Certified Firefighter II and EMT serving Fort Myers, FL. View certifications, training, and experience. Available for full-time firefighter positions.",
  keywords: [
    "Brady Stevens",
    "Firefighter",
    "EMT",
    "Fort Myers",
    "Florida",
    "Fire Academy",
    "NREMT",
    "Wildland Firefighting",
  ],
  openGraph: {
    title: "Brady Stevens | Firefighter II & EMT",
    description:
      "Certified Firefighter II and EMT serving Fort Myers, FL.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${oswald.variable} antialiased bg-bg-primary text-text-primary`}
      >
        {children}
      </body>
    </html>
  );
}
