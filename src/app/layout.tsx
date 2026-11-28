import type { Metadata, Viewport } from "next";
import { Russo_One, Urbanist } from "next/font/google";
import "./globals.css";

const head = Russo_One({ variable: "--font-head", weight: "400", subsets: ["latin"], display: "swap" });
const body = Urbanist({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "MaxFit Gym (AC) | Uttor Badda, Dhaka",
  description:
    "MaxFit Gym, GM Plaza, Uttor Badda: the biggest premium fully air-conditioned gym in Badda. Muscle gain, strength, fat loss, cardio, HIIT and yoga, with friendly trainers and lockers. Open 7 AM to 11 PM, Saturday to Thursday. Rated 4.6 on Google.",
  icons: { icon: "/gym/logo-mark.png" },
  openGraph: {
    title: "MaxFit Gym (AC) | Uttor Badda, Dhaka",
    description: "The biggest premium AC gym in Badda. Rated 4.6 on Google.",
    images: ["/gym/mural-floor.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
