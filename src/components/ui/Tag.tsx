import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-line px-2.5 py-1 text-[0.75rem] leading-none text-slate", className)}>
      {children}
    </span>
  );
}
