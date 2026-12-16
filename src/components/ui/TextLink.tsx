import { ArrowUpRight } from "lucide-react";

export function TextLink({ href, label, context }: { href: string; label: string; context?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline-grow inline-flex items-center gap-1">
      {label}
      <ArrowUpRight size={16} strokeWidth={1.25} aria-hidden="true" />
      <span className="sr-only">{context ? ` for ${context}` : ""} (opens in a new tab)</span>
    </a>
  );
}
