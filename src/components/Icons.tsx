import React from "react";
import { PhotoEntry } from "@/data/levelsData";

interface IconProps {
  className?: string;
}

export function BackArrowIcon({ className }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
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
      width="15"
      height="11"
      viewBox="0 0 16 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="1" y="8" width="2.4" height="3" rx="0.6" />
      <rect x="5" y="6" width="2.4" height="5" rx="0.6" />
      <rect x="9" y="3.5" width="2.4" height="7.5" rx="0.6" />
      <rect x="13" y="1" width="2.4" height="10" rx="0.6" opacity="0.35" />
    </svg>
  );
}

export function WifiIcon() {
  return (
    <svg
      width="14"
      height="11"
      viewBox="0 0 16 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M1.5 4.2a10 10 0 0 1 13 0" />
      <path d="M4.2 7a6.2 6.2 0 0 1 7.6 0" />
      <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BatteryIcon() {
  return (
    <svg
      width="22"
      height="12"
      viewBox="0 0 22 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <rect x="1" y="1.5" width="17" height="9" rx="2" />
      <rect x="2.8" y="3.3" width="9" height="5.4" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="19" y="4" width="1.8" height="4" rx="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HintBulbIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  );
}

export function PhotoIllustration({ photo }: { photo: PhotoEntry }) {
  switch (photo.graphicKind) {
    case "blue-box":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#dcd7ce" />
          <rect x="20" y="182" width="280" height="16" fill="#7c6b58" />
          <rect x="20" y="198" width="280" height="8" fill="#5d4f40" />
          <ellipse cx="70" cy="166" rx="28" ry="8" fill="#8b8f96" />
          <rect x="42" y="142" width="56" height="24" fill="#747980" />
          <ellipse cx="70" cy="142" rx="28" ry="8" fill="#9ca0a7" />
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

    case "train-window":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#2d3643" />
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
          <rect x="34" y="30" width="252" height="156" rx="10" fill="#18222e" />
          <rect x="34" y="138" width="252" height="48" fill="#121820" />
          <line x1="34" y1="138" x2="286" y2="138" stroke="#364659" strokeWidth="2" />
          <circle cx="88" cy="112" r="5" fill="#d9c49e" opacity="0.8" />
          <circle cx="164" cy="112" r="5" fill="#d9c49e" opacity="0.65" />
          <circle cx="240" cy="112" r="5" fill="#d9c49e" opacity="0.5" />
          <rect x="86" y="117" width="4" height="21" fill="#293545" />
          <rect x="162" y="117" width="4" height="21" fill="#293545" />
          <rect x="238" y="117" width="4" height="21" fill="#293545" />
          <rect x="18" y="196" width="284" height="10" rx="3" fill="#414d5c" />
        </svg>
      );

    case "cargo-seal":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#cfd3d7" />
          <rect x="0" y="170" width="320" height="70" fill="#b4b9bf" />
          {/* Broken metal cable */}
          <path
            d="M44 132 C85 88, 128 84, 152 106"
            fill="none"
            stroke="#59626d"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M174 114 C210 132, 246 118, 282 96"
            fill="none"
            stroke="#59626d"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Steel tag */}
          <rect
            x="68"
            y="96"
            width="184"
            height="68"
            rx="6"
            fill="#2b455e"
            stroke="#1b2d3e"
            strokeWidth="2.5"
          />
          <rect x="82" y="110" width="156" height="40" rx="3" fill="#f5f3ef" />
          <text
            x="160"
            y="128"
            textAnchor="middle"
            fill="#1b1e23"
            fontSize="12"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            SEAL #409
          </text>
          <text
            x="160"
            y="144"
            textAnchor="middle"
            fill="#9e3b33"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            DRYDOCK 3 — CUT
          </text>
        </svg>
      );

    case "harbor-fog":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#27323f" />
          <rect x="0" y="135" width="320" height="105" fill="#1b242f" />
          <rect x="40" y="148" width="240" height="14" fill="#4f4338" />
          <rect x="75" y="162" width="10" height="45" fill="#3b3229" />
          <rect x="235" y="162" width="10" height="45" fill="#3b3229" />
          <rect x="195" y="88" width="5" height="60" fill="#495360" />
          <circle cx="197.5" cy="84" r="6" fill="#e6cfa0" opacity="0.85" />
        </svg>
      );

    case "ferry-board":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#2c343d" />
          <rect x="36" y="42" width="248" height="156" rx="8" fill="#15191f" stroke="#535d6b" strokeWidth="3" />
          <text x="58" y="82" fill="#b6c0cc" fontSize="11" fontFamily="monospace">SOUTH HARBOR TERMINAL</text>
          <line x1="56" y1="94" x2="264" y2="94" stroke="#313945" strokeWidth="1.5" />
          <text x="58" y="122" fill="#e8ecf1" fontSize="13" fontWeight="700" fontFamily="monospace">22:05  NORTH SPIT</text>
          <text x="58" y="148" fill="#9bc0e6" fontSize="11" fontFamily="monospace">SLIP B  LAST CROSSING</text>
        </svg>
      );

    case "relay-cabinet":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#242930" />
          <rect x="64" y="28" width="192" height="184" rx="4" fill="#3a424d" stroke="#586370" strokeWidth="3" />
          <rect x="80" y="46" width="160" height="148" fill="#1b2026" />
          <rect x="96" y="64" width="44" height="28" fill="#29527a" />
          <rect x="156" y="64" width="66" height="28" fill="#46505c" />
          <rect x="96" y="108" width="126" height="36" rx="3" fill="#f5f3ef" />
          <text x="159" y="130" textAnchor="middle" fill="#9e3b33" fontSize="11" fontWeight="700" fontFamily="monospace">
            RELAY 4B — BYPASS
          </text>
        </svg>
      );

    case "blackwood-platform":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#151921" />
          <rect x="0" y="156" width="320" height="84" fill="#222833" />
          <line x1="0" y1="158" x2="320" y2="158" stroke="#c89b3c" strokeWidth="3" />
          <rect x="76" y="44" width="168" height="32" rx="4" fill="#1f2733" stroke="#475363" strokeWidth="2" />
          <text x="160" y="65" textAnchor="middle" fill="#d9e0e8" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">
            BLACKWOOD
          </text>
        </svg>
      );

    case "studio-mic":
      return (
        <svg
          viewBox="0 0 320 240"
          width="320"
          height="240"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="img"
          aria-label={photo.altText}
        >
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#232932" />
          <rect x="20" y="176" width="280" height="64" fill="#323944" />
          <rect x="148" y="106" width="24" height="52" rx="12" fill="#636d7a" />
          <line x1="160" y1="158" x2="160" y2="188" stroke="#85909e" strokeWidth="4" />
          <ellipse cx="160" cy="188" rx="28" ry="6" fill="#4f5866" />
          <rect x="46" y="188" width="84" height="34" rx="2" fill="#f5f3ef" />
        </svg>
      );

    case "brass-tag":
      return (
        <svg viewBox="0 0 320 240" width="320" height="240" style={{ width: "100%", height: "100%", display: "block" }} role="img" aria-label={photo.altText}>
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#6f6455" />
          <rect x="0" y="164" width="320" height="76" fill="#54493c" />
          <circle cx="118" cy="78" r="26" fill="none" stroke="#c9a45c" strokeWidth="10" />
          <path d="M138 96 L222 150 M202 138 L220 126 M216 148 L234 136 M186 130 L198 116" stroke="#c9a45c" strokeWidth="9" strokeLinecap="round" />
          <line x1="232" y1="152" x2="270" y2="176" stroke="#6b5b45" strokeWidth="2" />
          <rect x="64" y="170" width="146" height="52" rx="4" fill="#f4ecd9" stroke="#c8b78f" strokeWidth="1.5" />
          <text x="137" y="192" textAnchor="middle" fill="#22201b" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">BENCH 12</text>
          <text x="137" y="209" textAnchor="middle" fill="#8c2823" fontSize="10.5" fontWeight="700" fontFamily="system-ui, sans-serif">DRY CISTERN</text>
        </svg>
      );

    case "greenhouse-floor":
      return (
        <svg viewBox="0 0 320 240" width="320" height="240" style={{ width: "100%", height: "100%", display: "block" }} role="img" aria-label={photo.altText}>
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#6d6a61" />
          <path d="M0 60H320M0 120H320M80 0V240M200 0V240" stroke="#5b584f" strokeWidth="2" />
          <rect x="34" y="54" width="252" height="22" rx="3" fill="#5a4634" />
          <rect x="48" y="76" width="14" height="96" fill="#4a392b" />
          <rect x="258" y="76" width="14" height="96" fill="#4a392b" />
          <ellipse cx="164" cy="150" rx="58" ry="28" fill="#2e3433" stroke="#1d2221" strokeWidth="4" />
          <ellipse cx="164" cy="146" rx="38" ry="16" fill="#3c4442" />
          <rect x="150" y="136" width="28" height="8" rx="4" fill="#9d988c" />
          <rect x="28" y="42" width="62" height="16" rx="2" fill="#d8d0be" />
          <text x="59" y="54" textAnchor="middle" fill="#1b1e23" fontSize="9" fontWeight="700" fontFamily="system-ui, sans-serif">BENCH 12</text>
        </svg>
      );

    case "quarry-panel":
      return (
        <svg viewBox="0 0 320 240" width="320" height="240" style={{ width: "100%", height: "100%", display: "block" }} role="img" aria-label={photo.altText}>
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#2d333a" />
          <rect x="42" y="34" width="236" height="172" rx="10" fill="#3d4650" stroke="#5e6a77" strokeWidth="3" />
          <rect x="62" y="54" width="196" height="58" rx="4" fill="#13191f" />
          <text x="160" y="92" textAnchor="middle" fill="#e8d8a8" fontSize="27" fontWeight="700" fontFamily="monospace">4.1 mm/s</text>
          <rect x="62" y="128" width="94" height="54" rx="4" fill="#1b2229" />
          <rect x="164" y="128" width="94" height="54" rx="4" fill="#1b2229" />
          <text x="109" y="150" textAnchor="middle" fill="#9aa7b4" fontSize="9" fontFamily="monospace">LIMIT</text>
          <text x="109" y="169" textAnchor="middle" fill="#e8ecf1" fontSize="15" fontWeight="700" fontFamily="monospace">1.0</text>
          <text x="211" y="150" textAnchor="middle" fill="#9aa7b4" fontSize="9" fontFamily="monospace">BLAST</text>
          <text x="211" y="169" textAnchor="middle" fill="#e27873" fontSize="15" fontWeight="700" fontFamily="monospace">22:10</text>
        </svg>
      );

    case "wall-crack":
      return (
        <svg viewBox="0 0 320 240" width="320" height="240" style={{ width: "100%", height: "100%", display: "block" }} role="img" aria-label={photo.altText}>
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#ded8cc" />
          <path d="M0 80H320M0 160H320M80 0V240M160 0V240M240 0V240" stroke="#c8c0b2" strokeWidth="2" />
          <path d="M252 18 L236 58 L246 84 L214 118 L222 148 L190 184 L196 214" fill="none" stroke="#3d3832" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M236 58 L214 54 M214 118 L232 130 M222 148 L204 158" fill="none" stroke="#3d3832" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="30" y="184" width="74" height="40" rx="4" fill="#c3b9a8" />
          <rect x="38" y="176" width="58" height="12" rx="3" fill="#9d9689" />
        </svg>
      );

    case "flight-case":
      return (
        <svg viewBox="0 0 320 240" width="320" height="240" style={{ width: "100%", height: "100%", display: "block" }} role="img" aria-label={photo.altText}>
          <title>{photo.altText}</title>
          <rect width="320" height="240" fill="#3b3a36" />
          <rect x="0" y="176" width="320" height="64" fill="#514b42" />
          <rect x="44" y="66" width="232" height="126" rx="8" fill="#29527a" stroke="#173650" strokeWidth="4" />
          <rect x="44" y="108" width="232" height="8" fill="#1e3f5e" />
          <rect x="82" y="58" width="68" height="16" rx="4" fill="#1c2b3a" />
          <rect x="170" y="58" width="68" height="16" rx="4" fill="#1c2b3a" />
          <rect x="146" y="102" width="28" height="20" rx="3" fill="#c7b280" />
          <rect x="64" y="186" width="20" height="10" rx="3" fill="#1c252e" />
          <rect x="236" y="186" width="20" height="10" rx="3" fill="#1c252e" />
          <rect x="86" y="130" width="90" height="34" rx="3" fill="#f1ede3" />
          <text x="131" y="152" textAnchor="middle" fill="#1b1e23" fontSize="11" fontWeight="700" fontFamily="monospace">TAPE 01</text>
        </svg>
      );
  }
}
