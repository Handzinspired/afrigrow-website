import type { Metadata } from "next";
import "./globals.css";
import Header from "./ui";
import Footer from "./footer";

export const metadata: Metadata = {
  title: "AFRIGROW | Turning business challenges into growth opportunities",
  description: "AFRIGROW is building accessible, practical growth support for micro and small businesses.",
  icons: { icon: "/afrigrow-icon.png" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
