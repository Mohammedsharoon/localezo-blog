type AdSlotName = "home-inline" | "article-top" | "article-inline" | "article-bottom";

interface AdSlotProps {
  slot: AdSlotName;
  className?: string;
}

const slotHeights: Record<AdSlotName, number> = {
  "home-inline": 160,
  "article-top": 180,
  "article-inline": 240,
  "article-bottom": 220,
};

/**
 * Inert layout reservation for a future ad unit.
 * No ad network code, tracking, or ad-like creative is rendered.
 */
export function AdSlot({ slot, className = "" }: AdSlotProps) {
  return (
    <aside
      data-ad-slot={slot}
      aria-label="Advertisement slot reserved"
      className={`flex items-center justify-center rounded-2xl border border-dashed border-line bg-surface/70 text-xs text-muted ${className}`}
      style={{ minHeight: slotHeights[slot] }}
    >
      Ad slot reserved
    </aside>
  );
}
