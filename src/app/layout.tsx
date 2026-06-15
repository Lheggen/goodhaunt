// src/app/layout.tsx
// Root layout — wraps every page in the app.
//
// ClerkProvider must live at the very top of the React tree so that
// Clerk's hooks (useUser, useAuth, etc.) and server helpers (auth(), currentUser())
// work anywhere in the application.

import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import localFont from "next/font/local";
import "./globals.css";

// Geist is Next.js's default variable font — served locally for performance
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "GoodHaunt — Discover great hospitality",
  description:
    "GoodHaunt is a community-driven review platform for bars, restaurants, hotels, and every great place in between.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // ClerkProvider reads NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY from the environment automatically
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-950 text-neutral-50`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
