import React from "react";

interface IconProps {
  className?: string;
}

export function MessagesIcon({ className }: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 5.5C4 4.67 4.67 4 5.5 4h13c.83 0 1.5.67 1.5 1.5v9c0 .83-.67 1.5-1.5 1.5H9l-4.2 3.4c-.42.34-.8.13-.8-.4V5.5z" />
      <line x1="8" y1="8.5" x2="16" y2="8.5" />
      <line x1="8" y1="12" x2="13.5" y2="12" />
    </svg>
  );
}

export function NotesIcon({ className }: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <line x1="8.5" y1="8" x2="15.5" y2="8" />
      <line x1="8.5" y1="12" x2="15.5" y2="12" />
      <line x1="8.5" y1="16" x2="12.5" y2="16" />
    </svg>
  );
}

export function PhotosIcon({ className }: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M4.5 17l4.8-4.5 3.4 3.2 2.5-2.3 4.3 3.6" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <line x1="8" y1="3.5" x2="8" y2="7" />
      <line x1="16" y1="3.5" x2="16" y2="7" />
      <line x1="4" y1="10" x2="20" y2="10" />
      <rect x="8" y="13" width="3" height="3" />
    </svg>
  );
}

export function MusicIcon({ className }: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 17.5V6.5l10-2v11" />
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="15.5" r="2.5" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

export function BackArrowIcon({ className }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <polyline points="10 3.5 5.5 8 10 12.5" />
    </svg>
  );
}

export function SignalIcon() {
  return (
    <svg
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="1" y="8" width="2.5" height="3" rx="0.5" />
      <rect x="5" y="6" width="2.5" height="5" rx="0.5" />
      <rect x="9" y="3.5" width="2.5" height="7.5" rx="0.5" />
      <rect x="13" y="1" width="2.5" height="10" rx="0.5" opacity="0.35" />
    </svg>
  );
}

export function BatteryIcon() {
  return (
    <svg
      width="20"
      height="12"
      viewBox="0 0 20 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <rect x="1" y="2" width="15" height="8" rx="1.5" />
      <rect x="2.8" y="3.8" width="7" height="4.4" fill="currentColor" stroke="none" />
      <rect x="17" y="4.2" width="1.8" height="3.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TrainWindowIllustration({ altText }: { altText: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      width="320"
      height="240"
      style={{ width: "100%", height: "100%", display: "block" }}
      role="img"
      aria-label={altText}
    >
      <title>{altText}</title>
      <rect width="320" height="240" fill="#232b36" />
      {/* Train interior wall */}
      <rect x="0" y="0" width="320" height="240" fill="#2d3643" />
      {/* Window frame */}
      <rect
        x="28"
        y="24"
        width="264"
        height="168"
        rx="14"
        fill="#161d26"
        stroke="#495668"
        strokeWidth="6"
      />
      {/* Night sky & distant platform */}
      <rect x="34" y="30" width="252" height="156" rx="10" fill="#18222e" />
      <rect x="34" y="138" width="252" height="48" fill="#121820" />
      {/* Platform canopy & warm lights */}
      <line x1="34" y1="138" x2="286" y2="138" stroke="#364659" strokeWidth="2" />
      <circle cx="88" cy="112" r="5" fill="#d9c49e" opacity="0.8" />
      <circle cx="164" cy="112" r="5" fill="#d9c49e" opacity="0.65" />
      <circle cx="240" cy="112" r="5" fill="#d9c49e" opacity="0.5" />
      <rect x="86" y="117" width="4" height="21" fill="#293545" />
      <rect x="162" y="117" width="4" height="21" fill="#293545" />
      <rect x="238" y="117" width="4" height="21" fill="#293545" />
      {/* Window sill */}
      <rect x="18" y="196" width="284" height="10" rx="3" fill="#414d5c" />
    </svg>
  );
}

export function BlueBoxIllustration({ altText }: { altText: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      width="320"
      height="240"
      style={{ width: "100%", height: "100%", display: "block" }}
      role="img"
      aria-label={altText}
    >
      <title>{altText}</title>
      {/* Projection room wall */}
      <rect width="320" height="240" fill="#dcd7ce" />
      {/* Shelf */}
      <rect x="20" y="182" width="280" height="16" fill="#7c6b58" />
      <rect x="20" y="198" width="280" height="8" fill="#5d4f40" />
      {/* Film canister silhouette in background */}
      <ellipse cx="70" cy="166" rx="28" ry="8" fill="#8b8f96" />
      <rect x="42" y="142" width="56" height="24" fill="#747980" />
      <ellipse cx="70" cy="142" rx="28" ry="8" fill="#9ca0a7" />
      {/* Blue archival negatives box */}
      <rect
        x="88"
        y="74"
        width="184"
        height="108"
        rx="4"
        fill="#29527a"
        stroke="#1c3b59"
        strokeWidth="2"
      />
      {/* Box lid */}
      <rect
        x="82"
        y="62"
        width="196"
        height="22"
        rx="3"
        fill="#346494"
        stroke="#1c3b59"
        strokeWidth="2"
      />
      {/* White paper label */}
      <rect
        x="104"
        y="102"
        width="152"
        height="46"
        rx="2"
        fill="#f7f5f0"
        stroke="#c9c4ba"
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="122"
        textAnchor="middle"
        fill="#1b1e23"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Negatives —
      </text>
      <text
        x="180"
        y="138"
        textAnchor="middle"
        fill="#1b1e23"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Projection Room
      </text>
    </svg>
  );
}
