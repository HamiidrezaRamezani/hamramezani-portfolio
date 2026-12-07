import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="text-7xl" aria-hidden="true">🫥</p>
        <h1 className="mt-4 text-3xl font-extrabold">404</h1>
        <p className="mt-2 text-muted">This page wandered off. · این صفحه سرگردان شد.</p>
        <p className="mt-8"><Link href="/" className="chip">← Home</Link></p>
      </div>
    </main>
  );
}
