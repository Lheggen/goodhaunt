// src/app/page.tsx
// The public homepage for GoodHaunt.
// This is a Server Component (no "use client") — it runs on the server at request time.
//
// Placeholder design: brand hero + CTAs.
// Future work: replace with a real venue search bar and featured reviews feed.

import Link from "next/link";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-neutral-800">
        <span className="text-xl font-bold tracking-tight text-amber-400">
          GoodHaunt
        </span>

        <nav className="flex items-center gap-4 text-sm">
          {/* Show sign-in / sign-up when the user is logged out */}
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-4 py-1.5 rounded-md border border-neutral-700 hover:border-neutral-500 transition-colors cursor-pointer">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="px-4 py-1.5 rounded-md bg-amber-400 text-neutral-950 font-semibold hover:bg-amber-300 transition-colors cursor-pointer">
                Get started
              </button>
            </SignUpButton>
          </SignedOut>

          {/* Show Clerk's built-in user avatar + dropdown when signed in */}
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </nav>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <main className="flex flex-1 flex-col items-center justify-center text-center px-6 gap-6">
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
          Find your next{" "}
          <span className="text-amber-400">great haunt.</span>
        </h1>

        <p className="max-w-xl text-lg text-neutral-400 leading-relaxed">
          GoodHaunt is the community-driven guide to bars, restaurants, hotels,
          and every unforgettable place in between. Real reviews. Real
          experiences.
        </p>

        {/* CTAs — linked pages to be built in future sprints */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/venues"
            className="px-6 py-3 rounded-lg bg-amber-400 text-neutral-950 font-semibold hover:bg-amber-300 transition-colors"
          >
            Explore venues
          </Link>
          <Link
            href="/sign-up"
            className="px-6 py-3 rounded-lg border border-neutral-700 hover:border-neutral-500 transition-colors"
          >
            Write a review
          </Link>
        </div>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="py-6 text-center text-xs text-neutral-600">
        © {new Date().getFullYear()} GoodHaunt. All rights reserved.
      </footer>
    </div>
  );
}
