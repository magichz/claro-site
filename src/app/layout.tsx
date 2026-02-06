import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claro | See Clearly. Act Confidently.",
  description: "Claro builds AI-powered tools that bring clarity to chaos. Our flagship product ReviewShield AI protects and enhances your brand reputation.",
  keywords: ["AI", "reputation management", "ReviewShield", "brand protection", "clarity"],
  openGraph: {
    title: "Claro | See Clearly. Act Confidently.",
    description: "AI-powered clarity for the modern enterprise.",
    url: "https://claro.ai",
    siteName: "Claro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claro | See Clearly. Act Confidently.",
    description: "AI-powered clarity for the modern enterprise.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
