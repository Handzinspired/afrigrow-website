import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"AFRIGROW | Turning business challenges into growth opportunities", description:"Practical business growth support for micro and small businesses across Africa." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
