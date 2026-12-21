import React, { useState } from "react";
import { MapPin, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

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

  const handlePinClick = (pin: MapPin) => {
    setSelectedPinId(pin.id);
    if (toolMode === "highlighter" && pin.evidenceId) {
      onRecordEvidence(pin.evidenceId);
    }
  };

  return (
    <div className="app-view-enter">
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Maps</h1>
      </div>
      <div className="screen-body">
        <div className="map-canvas" role="img" aria-label="Saved location pins map">
          <svg
            viewBox="0 0 300 160"
            width="300"
            height="160"
            style={{ width: "100%", height: "auto", display: "block" }}
          >
            <rect width="300" height="160" fill="#e2e6de" />
            <path
              d="M0 120 Q90 105 180 125 T300 118 L300 160 L0 160 Z"
              fill="#c7d8e6"
            />
            <rect x="18" y="16" width="68" height="44" rx="6" fill="#d0decb" />
            <path
              d="M0 48 L300 48 M0 94 L300 94 M96 0 L96 130 M214 0 L214 128"
              stroke="#ffffff"
              strokeWidth="6"
            />
            <path
              d="M96 48 L214 94"
              stroke="#29527a"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            {pins.map((pin, idx) => {
              const cx = idx === 0 ? 96 : 214;
              const cy = idx === 0 ? 48 : 94;
              const isSelected = pin.id === activePin?.id;
              return (
                <g
                  key={pin.id}
                  onClick={() => handlePinClick(pin)}
                  style={{ cursor: "pointer" }}
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="17"
                      fill="#9e3b33"
                      opacity="0.18"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 10 : 7}
                    fill={isSelected ? "#9e3b33" : "#29527a"}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <circle cx={cx} cy={cy} r="2.5" fill="#ffffff" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="list-stack" style={{ marginTop: "12px" }}>
          {pins.map((pin) => {
            const isHighlighted = Boolean(
              pin.evidenceId && discoveredEvidence.includes(pin.evidenceId)
            );
            const canHighlight =
              toolMode === "highlighter" && Boolean(pin.evidenceId);

            return (
              <button
                key={pin.id}
                type="button"
                className={`list-card-btn${
                  pin.id === activePin?.id ? " selected" : ""
                }${canHighlight ? " highlight-target" : ""}${
                  isHighlighted ? " is-highlighted" : ""
                }`}
                onClick={() => handlePinClick(pin)}
              >
                <div className="list-card-top">
                  <span className="list-card-title">{pin.name}</span>
                  <span className="list-card-meta">{pin.category}</span>
                </div>
                <span className="map-coords">{pin.coordinates}</span>
                <p className="list-card-preview">{pin.note}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
