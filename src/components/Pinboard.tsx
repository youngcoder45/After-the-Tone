import React, { useEffect, useRef, useState } from "react";
import { LevelConfig, ToolMode, getClueCatalog } from "@/data/levelsData";
import {
  PinConnection,
  PinPosition,
  isReviewReadyForLevel,
} from "@/lib/gameState";

interface PinboardProps {
  levelConfig: LevelConfig;
  discoveredEvidence: string[];
  pinConnections: PinConnection[];
  pinPositions: Record<string, PinPosition>;
  toolMode: ToolMode;
  onAddConnection: (fromId: string, toId: string) => void;
  onClearConnections: () => void;
  onUpdatePosition: (pinId: string, pos: PinPosition) => void;
}

export function Pinboard({
  levelConfig,
  discoveredEvidence,
  pinConnections,
  pinPositions,
  toolMode,
  onAddConnection,
  onClearConnections,
  onUpdatePosition,
}: PinboardProps) {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  // Drop a half-finished marker line when the player changes tools.
  useEffect(() => {
    if (toolMode !== "marker") {
      setSelectedPinId(null);
    }
  }, [toolMode]);

  const clueCatalog = getClueCatalog(levelConfig);
  const pinnedCards = clueCatalog.filter((card) =>
    discoveredEvidence.includes(card.id)
  );

  const allRequiredPinned = levelConfig.requiredEvidenceIds.every((id) =>
    discoveredEvidence.includes(id)
  );
  const reviewReady = isReviewReadyForLevel(
    levelConfig.level,
    discoveredEvidence,
    pinConnections
  );

  const getPosition = (cardId: string, fallbackX: number, fallbackY: number): PinPosition => {
    return pinPositions[cardId] ?? { x: fallbackX, y: fallbackY };
  };

  const handleCardClick = (cardId: string) => {
    if (toolMode !== "marker") return;
    if (!selectedPinId) {
      setSelectedPinId(cardId);
      return;
    }
    if (selectedPinId === cardId) {
      setSelectedPinId(null);
      return;
    }
    onAddConnection(selectedPinId, cardId);
    setSelectedPinId(null);
  };

  const handlePointerDown = (e: React.PointerEvent, cardId: string) => {
    if (toolMode === "marker") return;
    setDraggingId(cardId);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent, cardId: string) => {
    if (draggingId !== cardId || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100 - 16;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100 - 6;
    const clampedX = Math.max(4, Math.min(64, rawX));
    const clampedY = Math.max(5, Math.min(76, rawY));
    onUpdatePosition(cardId, { x: clampedX, y: clampedY });
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  return (
    <section
      className={`pinboard-frame${toolMode === "marker" ? " marker-active" : ""}`}
      aria-label="Evidence pinboard"
    >
      <div className="pinboard-top-bar">
        <div>
          <span className="pinboard-heading">Evidence Pinboard</span>
          <span className="pinboard-sub">
            {toolMode === "marker"
              ? selectedPinId
                ? "Select a second pin to draw a red marker line"
                : "Red Marker active: click two pinned cards to connect them"
              : reviewReady
              ? `${pinnedCards.length} pinned · All key clues form one chain, review unlocked`
              : allRequiredPinned
              ? `${pinnedCards.length} pinned · Link all key clues into one chain with the Red Marker to unlock review`
              : `${pinnedCards.length} pinned · Drag cards to organize`}
          </span>
        </div>
        {pinConnections.length > 0 && (
          <button
            type="button"
            className="pinboard-clear-btn"
            onClick={() => {
              setSelectedPinId(null);
              onClearConnections();
            }}
          >
            Clear lines ({pinConnections.length})
          </button>
        )}
      </div>

      <div
        ref={boardRef}
        className="pinboard-surface"
        style={{ backgroundImage: "url('/images/corkboard.png')" }}
      >
        {/* Red Marker / String SVG Layer */}
        <svg
          className="pinboard-strings-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {pinConnections.map((conn, idx) => {
            const fromCard = pinnedCards.find((c) => c.id === conn.from);
            const toCard = pinnedCards.find((c) => c.id === conn.to);
            if (!fromCard || !toCard) return null;

            const p1 = getPosition(fromCard.id, fromCard.defaultX, fromCard.defaultY);
            const p2 = getPosition(toCard.id, toCard.defaultX, toCard.defaultY);

            return (
              <line
                key={`${conn.from}-${conn.to}-${idx}`}
                x1={p1.x + 15}
                y1={p1.y + 2}
                x2={p2.x + 15}
                y2={p2.y + 2}
                stroke="#b82924"
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity="0.92"
              />
            );
          })}
        </svg>

        {pinnedCards.length === 0 ? (
          <div className="pinboard-empty-note">
            <span className="pushpin-head" aria-hidden="true" />
            <p className="pinboard-empty-title">Board Empty</p>
            <p className="pinboard-empty-body">
              Switch to the <strong>Highlighter</strong> tool at the top, then
              click any message, note, photo, or document inside the phone to
              pin it here.
            </p>
          </div>
        ) : (
          pinnedCards.map((card) => {
            const pos = getPosition(card.id, card.defaultX, card.defaultY);
            const isSelected = selectedPinId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                className={`pinned-card kind-${card.kind}${
                  isSelected ? " marker-selected" : ""
                }${toolMode === "marker" ? " connectable" : ""}`}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                onClick={() => handleCardClick(card.id)}
                onPointerDown={(e) => handlePointerDown(e, card.id)}
                onPointerMove={(e) => handlePointerMove(e, card.id)}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onLostPointerCapture={handlePointerUp}
              >
                <span className="pushpin-head" aria-hidden="true" />
                <span className="pinned-card-source">{card.source}</span>
                <span className="pinned-card-title">{card.title}</span>
                <span className="pinned-card-snippet">{card.snippet}</span>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}
