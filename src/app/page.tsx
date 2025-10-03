import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 antialiased">
      {/* Top navigation */}
      <Navbar />

      {/* Hero */}
      <main className="flex items-start justify-center px-6">
        <div className="max-w-4xl w-full text-center py-24">
          {/* Announcement pill */}
          <div className="inline-flex items-center gap-3 px-3 py-2 rounded-full bg-slate-100 text-slate-700 text-sm mb-6 mx-auto">
            <span className="inline-block bg-slate-800 text-white text-xs px-2 py-0.5 rounded-full">New</span>
            <span>Make your inbox work for you — Smart email workflows & integrations</span>
            <svg className="ml-2" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-slate-900 tracking-tight mb-6">
            A productivity platform that
            <br />
            works like an
            <span className="inline-block ml-3 px-4 py-2 rounded-full text-4xl sm:text-5xl md:text-6xl align-baseline font-extrabold text-emerald-900 bg-gradient-to-r from-emerald-100 to-emerald-50 shadow-[0_10px_30px_rgba(16,185,129,0.06)] ring-1 ring-emerald-100/60 tracking-tight">Assistant</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Manage Outlook and email with intelligent inbox workflows, automate repetitive tasks, and connect your favorite tools — Notion, calendars, and more — to streamline your daily work.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center">
            <a
              href="/get-started"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow"
            >
              Get Started
            </a>
          </div>
        </div>
      </main>

      {/* optional small footer links */}
      <footer className="mt-8">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-slate-500 flex items-center justify-center gap-6">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
        </div>
      </footer>
    </div>
  );
}
