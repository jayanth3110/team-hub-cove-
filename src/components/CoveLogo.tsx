import { cn } from "@/lib/utils";
import { Waves } from "lucide-react";

/**
 * Cove brand mark — a glass chip with a soft wave glyph.
 * Used across the landing page, auth, and dashboard.
 */
export function CoveLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-sky-500 to-indigo-500 text-white",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_8px_20px_-6px_rgba(56,130,246,0.55)]",
        "ring-1 ring-white/50",
        className,
      )}
    >
      <Waves className="size-5" strokeWidth={2.4} />
    </div>
  );
}