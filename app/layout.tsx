import type { Metadata } from "next";
import { AnalyticsTracker } from "./components/analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: "Michelle Vu - Portfolio",
  description: "A playful, animated portfolio by Michelle Vu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><AnalyticsTracker />{children}</body>
    </html>
  );
}
