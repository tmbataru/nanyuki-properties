
import type { Metadata, Viewport } from "next";
import "./globals.css";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Nanyuki Properties | Find Your Place",
    template: "%s | Nanyuki Properties",
  },
  description:
    "Discover houses, rentals, land, plots and holiday accommodation in Nanyuki, Kenya.",
  keywords: [
    "Nanyuki Properties",
    "Houses for sale in Nanyuki",
    "Land for sale in Nanyuki",
    "Rentals in Nanyuki",
    "Holiday accommodation Nanyuki",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12372a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
