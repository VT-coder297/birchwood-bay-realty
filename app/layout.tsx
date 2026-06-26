import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Birchwood & Bay Realty — Seattle Real Estate",
    template: "%s | Birchwood & Bay Realty",
  },
  description:
    "Birchwood & Bay Realty brokers homes across Seattle and the Puget Sound — waterfront estates, city townhomes, and everything between.",
  openGraph: {
    title: "Birchwood & Bay Realty",
    description: "Real estate, properly considered. Seattle and the Sound.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <MotionConfig reducedMotion="user">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
