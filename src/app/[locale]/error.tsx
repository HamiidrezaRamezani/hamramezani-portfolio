"use client";
import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="text-6xl" aria-hidden="true">🫥</p>
        <p className="mt-4 text-lg">Something went wrong · مشکلی پیش آمد</p>
        <p className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={reset} className="chip">Reload · تلاش دوباره</button>
          <Link href="/" className="chip">Home · خانه</Link>
        </p>
      </div>
    </main>
  );
}
