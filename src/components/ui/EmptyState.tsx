import type { ReactNode } from "react";

export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div role="status" className="relative overflow-hidden rounded-[4px] border border-dashed border-line-strong px-6 py-16 text-center">
      <svg aria-hidden="true" viewBox="0 0 120 60" className="mx-auto mb-6 h-12 w-24 text-steel">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M10 50 L40 35 L70 50 L100 35" /><path d="M40 35 V15 L70 30 V50" /><path d="M10 50 V30 L40 15" strokeDasharray="3 3" />
        </g>
      </svg>
      <p className="display-sm">{title}</p>
      <p className="meta mx-auto mt-3 max-w-md text-[0.95rem]">{text}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
