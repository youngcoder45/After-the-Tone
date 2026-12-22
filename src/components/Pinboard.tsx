import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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
  onRemoveConnection: (fromId: string, toId: string) => void;
  onClearConnections: () => void;
  onUpdatePosition: (pinId: string, pos: PinPosition) => void;
}

interface BoardPoint {
  x: number;
  y: number;
}

interface ConnectionLine {
  key: string;
  fromId: string;
  toId: string;
  fromTitle: string;
  toTitle: string;
  path: string;
  mid: BoardPoint;
}

export function Pinboard({
  levelConfig,
  discoveredEvidence,
  pinConnections,
  pinPositions,
  toolMode,
  onAddConnection,
  onRemoveConnection,
  onClearConnections,
  onUpdatePosition,
}: PinboardProps) {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragRectCache = useRef<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const lastMoveEvent = useRef<{ cardId: string; x: number; y: number } | null>(
    null
  );
  const lastMoveTime = useRef(0);
  const [pinAnchors, setPinAnchors] = useState<Record<string, BoardPoint>>({});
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
  const pinnedKey = pinnedCards.map((card) => card.id).join("|");

  // Measure the centre of every visible push-pin relative to the board so
  // strings attach to the pin heads instead of a hardcoded card offset.
  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const pinnedIds = pinnedKey.split("|").filter(Boolean);
    let frame = 0;

    const measure = () => {
      const boardRect = board.getBoundingClientRect();
      if (boardRect.width === 0 || boardRect.height === 0) return;
      const next: Record<string, BoardPoint> = {};
      pinnedIds.forEach((id) => {
        const cardEl = cardRefs.current[id];
        if (!cardEl) return;
        const pinEl = cardEl.querySelector<HTMLElement>(".pushpin-head");
        const pinRect = (pinEl ?? cardEl).getBoundingClientRect();
        next[id] = {
          x:
            ((pinRect.left + pinRect.width / 2 - boardRect.left) /
              boardRect.width) *
            100,
          y:
            ((pinRect.top + pinRect.height / 2 - boardRect.top) /
              boardRect.height) *
            100,
        };
      });
      setPinAnchors((prev) => {
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(next);
        if (
          prevKeys.length === nextKeys.length &&
          nextKeys.every(
            (id) =>
              prev[id] &&
              Math.abs(prev[id].x - next[id].x) < 0.02 &&
              Math.abs(prev[id].y - next[id].y) < 0.02
          )
        ) {
          return prev;
        }
        return next;
      });
    };

    const scheduleMeasure = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleMeasure)
        : null;
    observer?.observe(board);
    pinnedIds.forEach((id) => {
      const cardEl = cardRefs.current[id];
      if (cardEl) observer?.observe(cardEl);
    });
    window.addEventListener("resize", scheduleMeasure);

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [pinnedKey, pinPositions, levelConfig.level]);

  const allRequiredPinned = levelConfig.requiredEvidenceIds.every((id) =>
    discoveredEvidence.includes(id)
  );
  const reviewReady = isReviewReadyForLevel(
    levelConfig.level,
    discoveredEvidence,
    pinConnections
  );

  const getPosition = (
    cardId: string,
    fallbackX: number,
    fallbackY: number
  ): PinPosition => {
    return pinPositions[cardId] ?? { x: fallbackX, y: fallbackY };
  };

  const getAnchor = (
    cardId: string,
    fallbackX: number,
    fallbackY: number
  ): BoardPoint => {
    return pinAnchors[cardId] ?? { x: fallbackX + 17, y: fallbackY + 2 };
  };

  const connectionLines: ConnectionLine[] = [];
  pinConnections.forEach((conn, idx) => {
    const fromCard = pinnedCards.find((c) => c.id === conn.from);
    const toCard = pinnedCards.find((c) => c.id === conn.to);
    if (!fromCard || !toCard) return;

    const p1 = getPosition(fromCard.id, fromCard.defaultX, fromCard.defaultY);
    const p2 = getPosition(toCard.id, toCard.defaultX, toCard.defaultY);
    const a = getAnchor(fromCard.id, p1.x, p1.y);
    const b = getAnchor(toCard.id, p2.x, p2.y);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const sag = Math.min(5.5, Math.hypot(dx, dy) * 0.1 + 0.9);
    const c1 = { x: a.x + dx * 0.3, y: a.y + dy * 0.3 + sag };
    const c2 = { x: a.x + dx * 0.7, y: a.y + dy * 0.7 + sag };
    const mid = {
      x: (a.x + 3 * c1.x + 3 * c2.x + b.x) / 8,
      y: (a.y + 3 * c1.y + 3 * c2.y + b.y) / 8,
    };
    const path = `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} C ${c1.x.toFixed(
      2
    )} ${c1.y.toFixed(2)}, ${c2.x.toFixed(2)} ${c2.y.toFixed(
      2
    )}, ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;

    connectionLines.push({
      key: `${conn.from}-${conn.to}-${idx}`,
      fromId: conn.from,
      toId: conn.to,
      fromTitle: fromCard.title,
      toTitle: toCard.title,
      path,
      mid,
    });
  });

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
    dragRectCache.current = null;
    lastMoveEvent.current = null;
    lastMoveTime.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent, cardId: string) => {
    if (draggingId !== cardId || !boardRef.current) return;
    // Cache the board rect once per drag so every move frame only needs
    // one cheap property read instead of a full layout invalidation.
    if (!dragRectCache.current) {
      const rect = boardRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dragRectCache.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    }
    const board = dragRectCache.current;
    const cardEl = cardRefs.current[cardId];
    const cardWidthPct = cardEl
      ? (cardEl.offsetWidth / board.width) * 100
      : 34;
    const cardHeightPct = cardEl
      ? (cardEl.offsetHeight / board.height) * 100
      : 24;
    const rawX =
      ((e.clientX - board.left) / board.width) * 100 - cardWidthPct / 2;
    const rawY = ((e.clientY - board.top) / board.height) * 100 - 6;
    const maxX = Math.max(2, 98 - cardWidthPct);
    const maxY = Math.max(4, 98 - cardHeightPct);
    const clampedX = Math.max(2, Math.min(maxX, rawX));
    const clampedY = Math.max(1, Math.min(maxY, rawY));
    // Throttle position updates to ~30 fps so high-rate touch devices
    // (60-120 Hz) do not queue up whole-tree re-renders mid-frame.
    const now = performance.now();
    if (now - lastMoveTime.current < 30) {
      lastMoveEvent.current = { cardId, x: clampedX, y: clampedY };
      return;
    }
    lastMoveTime.current = now;
    lastMoveEvent.current = null;
    onUpdatePosition(cardId, { x: clampedX, y: clampedY });
  };

  const handlePointerUp = () => {
    // Flush the last throttled move so the card lands where the finger did.
    const pending = lastMoveEvent.current;
    lastMoveEvent.current = null;
    setDraggingId(null);
    if (pending) {
      onUpdatePosition(pending.cardId, { x: pending.x, y: pending.y });
    }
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
                : pinConnections.length > 0
                ? "Red Marker active: click two pins to connect · × on a line removes it"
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
        {/* Red Marker / String SVG Layer (behind the pinned cards) */}
        <svg
          className="pinboard-strings-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {connectionLines.map((line) => (
            <path
              key={line.key}
              d={line.path}
              fill="none"
              stroke="#b82924"
              strokeWidth="1.6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.92"
            />
          ))}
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
                ref={(el) => {
                  cardRefs.current[card.id] = el;
                }}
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

        {toolMode === "marker" &&
          connectionLines.map((line) => (
            <button
              key={`delete-${line.key}`}
              type="button"
              className="connection-delete-btn"
              style={{ left: `${line.mid.x}%`, top: `${line.mid.y}%` }}
              aria-label={`Remove connection between ${line.fromTitle} and ${line.toTitle}`}
              title="Remove connection"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveConnection(line.fromId, line.toId);
              }}
            >
              <span className="connection-delete-dot" aria-hidden="true">
                ×
              </span>
            </button>
          ))}
      </div>
    </section>
  );
}
