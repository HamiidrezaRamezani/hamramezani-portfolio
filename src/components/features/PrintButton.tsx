"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="no-print inline-flex h-12 items-center gap-3 rounded-[3px] border border-line-strong px-6 text-[0.95rem] font-medium text-ice transition-colors hover:border-accent hover:text-accent">
      <Printer aria-hidden="true" size={16} />{label}
    </button>
  );
}
