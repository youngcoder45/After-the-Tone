import React, { useEffect, useState } from "react";
import { HintBulbIcon } from "@/components/Icons";

interface HintWidgetProps {
  caseCode: string;
  hints: string[];
  hintsUsedCount: number;
  onRevealHint: () => void;
}

export function HintWidget({
  caseCode,
  hints,
  hintsUsedCount,
  onRevealHint,
}: HintWidgetProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const revealedHints = hints.slice(0, hintsUsedCount);
  const hasMore = hintsUsedCount < hints.length;

  return (
    <div className="hint-dock">
      {open && (
        <section
          className="hint-popover"
          aria-label={`${caseCode} hints`}
        >
          <div className="hint-popover-header">
            <span className="hint-popover-title">{caseCode} Hints</span>
            <button
              type="button"
              className="hint-close-btn"
              onClick={() => setOpen(false)}
              aria-label="Close hints"
            >
              Close
            </button>
          </div>

          {revealedHints.length === 0 ? (
            <p className="hint-empty">
              No hints revealed yet. Reveal one if you are unsure where to look
              next.
            </p>
          ) : (
            <ol className="hint-list">
              {revealedHints.map((hint, idx) => (
                <li key={idx} className="hint-item">
                  {hint}
                </li>
              ))}
            </ol>
          )}

          <div className="hint-popover-actions">
            <button
              type="button"
              className="hint-reveal-btn"
              disabled={!hasMore}
              onClick={onRevealHint}
            >
              {hasMore
                ? `Reveal hint (${hintsUsedCount + 1}/${hints.length})`
                : "All hints revealed"}
            </button>
          </div>
        </section>
      )}

      <button
        type="button"
        className="hint-trigger-btn"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <HintBulbIcon />
        <span>
          Hints ({hintsUsedCount}/{hints.length})
        </span>
      </button>
    </div>
  );
}
