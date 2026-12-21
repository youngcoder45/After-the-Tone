import React, { useState } from "react";
import { MapPin } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MapsAppProps {
  pins: MapPin[];
  onBackHome: () => void;
}

export function MapsApp({ pins, onBackHome }: MapsAppProps) {
  const [selectedPinId, setSelectedPinId] = useState<string>(
    pins[0]?.id ?? ""
  );
  const activePin = pins.find((p) => p.id === selectedPinId) ?? pins[0];

  return (
    <>
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Maps</h1>
      </div>
      <div className="screen-body">
        <div className="map-canvas" role="img" aria-label="Saved location pins map">
          <svg viewBox="0 0 300 140" width="300" height="140" style={{ width: "100%", height: "auto", display: "block" }}>
            <rect width="300" height="140" fill="#dfe4dc" />
            <path d="M0 42 L300 42 M0 98 L300 98 M85 0 L85 140 M215 0 L215 140" stroke="#c8d0c4" strokeWidth="6" />
            <path d="M85 42 L215 98" stroke="#29527a" strokeWidth="2.5" strokeDasharray="5 4" />
            {pins.map((pin, idx) => {
              const cx = idx === 0 ? 85 : 215;
              const cy = idx === 0 ? 42 : 98;
              const isSelected = pin.id === activePin?.id;
              return (
                <g key={pin.id}>
                  <circle cx={cx} cy={cy} r={isSelected ? 10 : 7} fill={isSelected ? "#9e3b33" : "#29527a"} />
                  <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="list-stack" style={{ marginTop: "12px" }}>
          {pins.map((pin) => (
            <button
              key={pin.id}
              type="button"
              className={`list-card-btn${pin.id === activePin?.id ? " selected" : ""}`}
              onClick={() => setSelectedPinId(pin.id)}
            >
              <div className="list-card-top">
                <span className="list-card-title">{pin.name}</span>
                <span className="list-card-meta">{pin.category}</span>
              </div>
              <span className="map-coords">{pin.coordinates}</span>
              <p className="list-card-preview">{pin.note}</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
