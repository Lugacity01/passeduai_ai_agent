import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "PassEduAI AI Support | Official AI-Powered Help Center",
  description: "Get instant, reliable support answers 24/7. Find articles and support for AI Credits, accounts, billing, JAMB & Post-UTME preparation, and school dashboards.",
  keywords: ["PassEduAI", "AI Support", "JAMB Prep", "Post-UTME", "CBT ID", "AI Credits", "Admission competitiveness"],
  authors: [{ name: "PassEduAI Support Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
