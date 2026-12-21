import React from "react";

interface CluePinBadgeProps {
  dark?: boolean;
}

export function CluePinBadge({ dark = false }: CluePinBadgeProps) {
  return (
    <span className={`clue-pin-badge${dark ? " dark" : ""}`}>
      <svg
        width="11"
        height="11"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 8.5l3.2 3.2L13 4.8" />
      </svg>
      Pinned
    </span>
  );
}

export function clueKeyDown(
  event: React.KeyboardEvent,
  action: () => void
): void {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    action();
  }
}
