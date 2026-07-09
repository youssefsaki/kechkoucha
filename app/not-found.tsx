import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-surf-beige px-6 font-vintage text-surf-ink">
      <h1 className="font-display text-4xl uppercase">Page not found</h1>
      <Link href="/" className="underline">
        Back home
      </Link>
    </main>
  );
}
