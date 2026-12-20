import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keep It Quiet — B.Cyber",
  description: "A note to every B.Cyber aspirant: protect your preparation, respect the process, and let your work speak.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Keep It Quiet — B.Cyber",
    description: "Some plans are better protected while they're still becoming real.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}