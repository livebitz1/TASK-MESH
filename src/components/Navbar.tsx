"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <header className="max-w-7xl mx-auto px-6 py-6">
      <div className="mx-auto bg-white rounded-full px-6 py-3 shadow-lg border border-transparent flex items-center gap-6">
        {/* Logo (left) */}
        <div className="flex items-center gap-4">
          <div className="text-lg font-bold tracking-tight">LOGO</div>
        </div>

        {/* Centered nav links */}
        <nav className="hidden md:flex gap-8 mx-auto text-sm text-slate-700">
          <a href="#" className="relative group overflow-hidden px-1 py-1">
            <span aria-hidden className="absolute inset-0 bg-emerald-100/90 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 transform" />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-emerald-900">Start here</span>
          </a>

          <a href="#" className="relative group overflow-hidden px-1 py-1">
            <span aria-hidden className="absolute inset-0 bg-emerald-100/90 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 transform" />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-emerald-900">Benefits</span>
          </a>

          <a href="#" className="relative group overflow-hidden px-1 py-1">
            <span aria-hidden className="absolute inset-0 bg-emerald-100/90 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 transform" />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-emerald-900">Process</span>
          </a>

          <a href="#" className="relative group overflow-hidden px-1 py-1">
            <span aria-hidden className="absolute inset-0 bg-emerald-100/90 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 transform" />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-emerald-900">Compare</span>
          </a>

          <a href="#" className="relative group overflow-hidden px-1 py-1">
            <span aria-hidden className="absolute inset-0 bg-emerald-100/90 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 transform" />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-emerald-900">Pricing</span>
          </a>

          <a href="#" className="relative group overflow-hidden px-1 py-1">
            <span aria-hidden className="absolute inset-0 bg-emerald-100/90 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 transform" />
            <span className="relative z-10 transition-colors duration-200 group-hover:text-emerald-900">FAQs</span>
          </a>
        </nav>

        {/* Sign in / User (right) */}
        <div className="hidden md:block">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="inline-block bg-slate-900 text-white px-4 py-2 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <div className="rounded-full overflow-hidden">
              <UserButton />
            </div>
            {/* Sync user on sign-in */}
            <SyncUser />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}

function SyncUser() {
  const { isSignedIn, user } = useUser();
  const [synced, setSynced] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isSignedIn || synced || !user) return;

    const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses?.[0]?.emailAddress || "";
    const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username || undefined;
    const profileImage = user.imageUrl ?? null;

    const payload = {
      userId: user.id,
      email,
      name,
      profileImageUrl: profileImage,
    };

    const doSync = async () => {
      try {
        const res = await fetch("/api/sync-user", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          setSynced(true);
          console.log("SyncUser: success", data);
        } else {
          console.warn("SyncUser: failed", res.status, data);
          // retry once
          if (attempt < 1) setAttempt((a) => a + 1);
        }
      } catch (err) {
        console.error("SyncUser: error", err);
        if (attempt < 1) setAttempt((a) => a + 1);
      }
    };

    doSync();
  }, [isSignedIn, user, synced, attempt]);

  return null;
}
