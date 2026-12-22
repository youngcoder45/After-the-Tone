import React, { useState } from "react";
import { MapPin, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge } from "@/components/CluePin";

const MAP_POINTS = [
  { x: 96, y: 48 },
  { x: 214, y: 94 },
  { x: 152, y: 70 },
  { x: 60, y: 92 },
  { x: 250, y: 40 },
];

interface MapsAppProps {
  pins: MapPin[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function MapsApp({
  pins,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: MapsAppProps) {
  const [selectedPinId, setSelectedPinId] = useState<string>(
    pins[0]?.id ?? ""
  );
  const activePin = pins.find((p) => p.id === selectedPinId) ?? pins[0];
  const canHighlight = toolMode === "highlighter";

  const handlePinClick = (pin: MapPin) => {
    setSelectedPinId(pin.id);
    if (canHighlight) {
      onRecordEvidence(pin.evidenceId ?? pin.id);
    }
  };

  return (
    <div className="app-view-enter maps-app">
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <div className="app-header-center">
          <span className="app-header-kicker">Maps</span>
          <h1 className="app-title">Saved places</h1>
        </div>
      </div>
      <div className="screen-body maps-body">
        <div className="map-canvas" role="group" aria-label="Saved location pins map">
          <div className="map-canvas-head" aria-hidden="true">
            <span className="map-canvas-title">Saved places</span>
            <span className="map-canvas-scale">200 m</span>
          </div>
          <svg
            viewBox="0 0 300 180"
            width="300"
            height="180"
            style={{ width: "100%", height: "auto", display: "block" }}
            role="group"
            aria-label="Map with saved location pins"
          >
            <title>Saved location pins map</title>
            <rect width="300" height="180" fill="#e3e5da" />
            {/* city blocks */}
            <g fill="#d3d7c9" stroke="#c4c9bb" strokeWidth="0.8">
              <rect x="14" y="16" width="72" height="34" rx="3" />
              <rect x="108" y="12" width="90" height="38" rx="3" />
              <rect x="218" y="14" width="68" height="36" rx="3" />
              <rect x="18" y="68" width="66" height="42" rx="3" />
              <rect x="108" y="68" width="84" height="42" rx="3" />
              <rect x="218" y="68" width="68" height="42" rx="3" />
              <rect x="20" y="128" width="62" height="38" rx="3" />
              <rect x="108" y="128" width="84" height="38" rx="3" />
              <rect x="220" y="128" width="64" height="38" rx="3" />
            </g>
            {/* park */}
            <path d="M18 18 H86 V48 H18 Z" fill="#c9dcc2" />
            <g fill="#7fa276" opacity="0.8">
              <circle cx="32" cy="28" r="5" />
              <circle cx="46" cy="38" r="4" />
              <circle cx="66" cy="26" r="6" />
              <circle cx="76" cy="40" r="4" />
            </g>
            <text x="52" y="60" textAnchor="middle" fontSize="6" fill="#5d7357" fontFamily="Liberation Sans, Arial, sans-serif" letterSpacing="0.5">PARK</text>
            {/* river */}
            <path
              d="M0 138 Q60 118 120 136 T240 132 T300 142 L300 180 L0 180 Z"
              fill="#bfd5e2"
            />
            <path
              d="M0 146 Q70 126 130 144 T250 140 T300 150"
              fill="none"
              stroke="#dbe9f0"
              strokeWidth="1.4"
              opacity="0.8"
            />
            <text x="196" y="166" fontSize="7" fill="#557487" fontFamily="Liberation Serif, Georgia, serif" fontStyle="italic">Harbor Canal</text>
            {/* roads */}
            <g stroke="#ffffff" strokeLinecap="round">
              <path d="M0 56 H300" strokeWidth="7" />
              <path d="M0 116 H300" strokeWidth="7" />
              <path d="M96 0 V130" strokeWidth="7" />
              <path d="M204 0 V128" strokeWidth="7" />
              <path d="M0 56 H300 M0 116 H300" stroke="#e6dcc3" strokeWidth="1" />
              <path d="M96 0 V130 M204 0 V128" stroke="#e6dcc3" strokeWidth="1" />
              <path d="M0 86 H300" strokeWidth="4" />
              <path d="M40 0 V130" strokeWidth="4" />
              <path d="M258 0 V132" strokeWidth="4" />
            </g>
            {/* street labels */}
            <g fill="#7f8378" fontSize="5.4" fontFamily="Liberation Sans, Arial, sans-serif" letterSpacing="0.6">
              <text x="10" y="53">MARKET LANE</text>
              <text x="224" y="113">PIER ROAD</text>
              <text x="100" y="24" transform="rotate(90 100 24)">CANAL ST</text>
              <text x="208" y="22" transform="rotate(90 208 22)">DOCK ST</text>
              <text x="150" y="84">ORION SQ</text>
              <text x="10" y="101">SOUTH QUAY</text>
            </g>
            {/* route */}
            <path
              d="M96 48 L152 70 L214 94"
              fill="none"
              stroke="#8e2f28"
              strokeWidth="2.4"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
            <path
              d="M60 92 L96 48"
              fill="none"
              stroke="#29527a"
              strokeWidth="1.6"
              strokeDasharray="3 4"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* compass */}
            <g transform="translate(278 20)" aria-hidden="true">
              <circle r="10" fill="#f6f4ee" stroke="#b8b6ab" strokeWidth="1" />
              <path d="M0 -7 L2.6 0 L0 -1.6 L-2.6 0 Z" fill="#8e2f28" />
              <path d="M0 7 L2.6 0 L0 1.6 L-2.6 0 Z" fill="#6f746a" />
              <text y="-12" textAnchor="middle" fontSize="5" fill="#5d6058" fontFamily="Liberation Sans, Arial, sans-serif">N</text>
            </g>
            {pins.map((pin, idx) => {
              const point = MAP_POINTS[idx % MAP_POINTS.length];
              const cx = point.x;
              const cy = point.y;
              const isSelected = pin.id === activePin?.id;
              return (
                <g key={pin.id}>
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="17"
                      fill="#9e3b33"
                      opacity="0.18"
                      pointerEvents="none"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 10 : 7}
                    fill={isSelected ? "#9e3b33" : "#29527a"}
                    stroke="#ffffff"
                    strokeWidth="2"
                    pointerEvents="none"
                  />
                  <text
                    x={cx}
                    y={cy + 2.8}
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="bold"
                    fill="#ffffff"
                    fontFamily="Liberation Sans, Arial, sans-serif"
                    pointerEvents="none"
                  >
                    {idx + 1}
                  </text>
                  {isSelected && (
                    <text
                      x={cx}
                      y={cy - 15}
                      textAnchor="middle"
                      fontSize="6.5"
                      fill="#5a211d"
                      fontFamily="Liberation Sans, Arial, sans-serif"
                      fontWeight="bold"
                      pointerEvents="none"
                    >
                      {pin.name.length > 20 ? `${pin.name.slice(0, 19)}…` : pin.name}
                    </text>
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="18"
                    fill="transparent"
                    pointerEvents="all"
                    style={{ cursor: "pointer" }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select map pin: ${pin.name}`}
                    aria-pressed={isSelected}
                    onClick={() => handlePinClick(pin)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handlePinClick(pin);
                      }
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {activePin && (
          <section className="map-detail-card" aria-label="Selected place">
            <div className="map-detail-top">
              <div>
                <span className="map-detail-kicker">Selected pin</span>
                <h2 className="map-detail-title">{activePin.name}</h2>
              </div>
              <span className="map-detail-category">{activePin.category}</span>
            </div>
            <p className="map-detail-coords">{activePin.coordinates}</p>
            <p className="map-detail-note">{activePin.note}</p>
            {canHighlight &&
              (() => {
                const clueId = activePin.evidenceId ?? activePin.id;
                const isHighlighted = discoveredEvidence.includes(clueId);
                return isHighlighted ? (
                  <span className="map-detail-pinned">✓ Pinned to evidence board</span>
                ) : (
                  <button
                    type="button"
                    className="map-pin-action"
                    onClick={() => onRecordEvidence(clueId)}
                  >
                    Pin this place to the evidence board
                  </button>
                );
              })()}
          </section>
        )}

        <div className="map-saved-head">
          <span className="app-section-kicker">Saved places</span>
          <span className="map-saved-count">{pins.length} pins</span>
        </div>

        <div className="list-stack map-list-stack">
          {pins.map((pin, idx) => {
            const clueId = pin.evidenceId ?? pin.id;
            const isHighlighted = discoveredEvidence.includes(clueId);

            return (
              <button
                key={pin.id}
                type="button"
                className={`list-card-btn map-list-card${
                  pin.id === activePin?.id ? " selected" : ""
                }${canHighlight ? " highlight-target" : ""}${
                  isHighlighted ? " is-highlighted" : ""
                }`}
                onClick={() => handlePinClick(pin)}
              >
                {isHighlighted && <CluePinBadge />}
                <span className="map-list-index" aria-hidden="true">
                  {idx + 1}
                </span>
                <span className="map-list-main">
                  <span className="list-card-top">
                    <span className="list-card-title">{pin.name}</span>
                    <span className="list-card-meta">{pin.category}</span>
                  </span>
                  <span className="map-coords">{pin.coordinates}</span>
                  <span className="list-card-preview">{pin.note}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
