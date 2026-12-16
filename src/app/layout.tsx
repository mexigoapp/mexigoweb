import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_STORE_ID, SITE_URL } from "@/data/site";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "MexiGo — Your Guide to Mexico",
  description:
    "MexiGo is the iOS app for exploring destinations, activities, attractions, events, golf, restaurants, and more across Mexico.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: "MexiGo",
    title: "MexiGo: Your Guide to Mexico",
    description:
      "Hand-picked restaurants, beaches, festivals and Pueblos Mágicos across eight Mexican destinations. Free on the App Store.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
  itunes: {
    appId: APP_STORE_ID,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
