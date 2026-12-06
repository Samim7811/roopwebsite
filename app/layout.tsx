import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Roofing Pro | Roofing Done Right", description: "Premium roof replacement, repair and installation. Request a free roof inspection and estimate.", metadataBase: new URL("https://example.com") };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }