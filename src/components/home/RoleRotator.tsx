"use client";

import { useEffect, useState } from "react";

/** Cycles through short role titles. Screen readers get the full list once (sr-only); the animation is skipped for reduced motion. */
export function RoleRotator({ roles, label }: { roles: string[]; label: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (roles.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), 3200);
    return () => window.clearInterval(id);
  }, [roles.length]);
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 text-[1.05rem] text-ice/85 md:text-[1.2rem]">
      <span className="sr-only">{label}: {roles.join(", ")}</span>
      <span aria-hidden="true" className="h-px w-8 translate-y-[-0.3em] self-center bg-accent" />
      <span aria-hidden="true" key={i} className="role-in inline-block font-medium text-accent">{roles[i]}</span>
    </p>
  );
}
