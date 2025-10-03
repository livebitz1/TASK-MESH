import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-semibold mb-4">About this app</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          This is a minimal About page. The default demo content was removed from the home
          page and replaced with focused, semantic markup suitable for building your app.
        </p>

        <nav>
          <Link href="/" className="inline-block rounded-md border px-4 py-2 text-sm">
            Back to Home
          </Link>
        </nav>
      </div>
    </main>
  );
}
