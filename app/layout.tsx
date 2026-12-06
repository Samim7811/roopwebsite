import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Roofing Pro | Roofing Done Right", description: "Roof replacement, roof repair and inspections. Request a free roofing estimate." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }