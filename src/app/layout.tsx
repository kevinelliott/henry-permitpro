import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PermitPro — Building Permit Assistant for Homeowners & Contractors",
  description:
    "Get a complete permit checklist, scope of work template, required documents, and timeline for your home improvement project — by project type and state.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
