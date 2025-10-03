"use client";

import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-lg font-bold tracking-tight">LOGO</div>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm text-slate-700">
        <a href="#" className="hover:underline">Start here</a>
        <a href="#" className="hover:underline">Benefits</a>
        <a href="#" className="hover:underline">Process</a>
        <a href="#" className="hover:underline">Compare</a>
        <a href="#" className="hover:underline">Pricing</a>
        <a href="#" className="hover:underline">FAQs</a>
      </nav>

      <div className="hidden md:block">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="inline-block bg-slate-900 text-white px-4 py-2 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow">
              Sign in
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </header>
  );
}
