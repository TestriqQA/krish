import { cx } from "@/lib/site";

/** Marks anything the client still has to supply, so nobody mistakes it for real content. */
export function PlaceholderTag({ children = "Placeholder", onGold = false }: { children?: string; onGold?: boolean }) {
  return (
    <span
      className={cx(
        "label inline-block rounded-full border border-dashed px-3 py-1.5 text-[0.6rem]",
        onGold ? "border-brand-950/60 text-brand-950" : "border-gold-400/60 bg-night/60 text-gold-400",
      )}
    >
      {children}
    </span>
  );
}
