import React, { useState } from "react";
import { ToolMode, VoiceMemoEntry } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface VoiceMemosAppProps {
  memos: VoiceMemoEntry[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

const WAVE_BARS = [
  24, 42, 68, 36, 54, 82, 48, 30, 64, 90, 52, 38, 72, 44, 28, 60, 76, 40, 32,
  56, 46, 28, 36, 22,
];

const MINI_WAVES = [
  [22, 48, 30, 66, 40, 78, 52, 28, 60, 36, 70, 44],
  [36, 60, 28, 74, 50, 32, 66, 42, 80, 34, 58, 26],
  [28, 52, 70, 38, 62, 30, 76, 46, 34, 68, 40, 24],
];

function MiniWave({ index }: { index: number }) {
  const bars = MINI_WAVES[index % MINI_WAVES.length];
  return (
    <span className="vm-mini-wave" aria-hidden="true">
      {bars.map((height, barIdx) => (
        <span key={barIdx} style={{ height: `${height}%` }} />
      ))}
    </span>
  );
}

export function VoiceMemosApp({
  memos,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: VoiceMemosAppProps) {
  const [selectedMemo, setSelectedMemo] = useState<VoiceMemoEntry | null>(null);
  const [activeSegmentIdx, setActiveSegmentIdx] = useState(0);

  if (selectedMemo) {
    const clueId = selectedMemo.evidenceId ?? selectedMemo.id;
    const isHighlighted = discoveredEvidence.includes(clueId);
    const canHighlight = toolMode === "highlighter";

    const handlePin = () => {
      if (canHighlight) {
        onRecordEvidence(clueId);
      }
    };

    return (
      <div className="app-view-enter">
        <div className="app-header vm-dark-header">
          <button
            type="button"
            className="app-back-btn vm-accent"
            onClick={() => setSelectedMemo(null)}
          >
            <BackArrowIcon />
            Recordings
          </button>
          <h1 className="app-title vm-title">{selectedMemo.title}</h1>
        </div>
        <div className="screen-body vm-dark-body">
          <div className="vm-waveform-box" aria-hidden="true">
            {WAVE_BARS.map((height, idx) => {
              const progressRatio =
                (activeSegmentIdx + 1) /
                Math.max(1, selectedMemo.segments.length);
              const isHighlightedBar = idx / WAVE_BARS.length <= progressRatio;
              return (
                <span
                  key={idx}
                  className={`vm-wave-bar${isHighlightedBar ? " active" : ""}`}
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
          <p className="vm-meta-line">
            {selectedMemo.recordedAt} · {selectedMemo.duration} · Transcript
          </p>
          <div className="vm-transcript-head" aria-hidden="true">
            <span>Transcript</span>
            <span>{selectedMemo.segments.length} segments</span>
          </div>
          <div
            className={`vm-transcript-stack clue-target${
              canHighlight ? " highlight-target" : ""
            }${isHighlighted ? " is-highlighted-dark" : ""}`}
            role={canHighlight ? "button" : undefined}
            tabIndex={canHighlight ? 0 : undefined}
            aria-label={canHighlight ? `Pin recording: ${selectedMemo.title}` : undefined}
            onClick={handlePin}
            onKeyDown={canHighlight ? (e) => clueKeyDown(e, handlePin) : undefined}
          >
            {isHighlighted && <CluePinBadge dark />}
            {selectedMemo.segments.map((seg, idx) => (
              <button
                key={idx}
                type="button"
                className={`vm-segment-btn${
                  activeSegmentIdx === idx ? " active" : ""
                }`}
                onClick={() => setActiveSegmentIdx(idx)}
              >
                <span className="vm-seg-time">{seg.timestamp}</span>
                <span className="vm-seg-text">
                  <strong>{seg.speaker}:</strong> {seg.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-view-enter">
      <div className="app-header vm-dark-header">
        <button
          type="button"
          className="app-back-btn vm-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title vm-title">Voice Memos</h1>
      </div>
      <div className="screen-body vm-dark-body">
          <div className="vm-list-head">
            <span className="vm-list-kicker">On this phone</span>
            <span className="vm-list-count">
              {memos.length} {memos.length === 1 ? "recording" : "recordings"}
            </span>
          </div>
          <div className="list-stack">
            {memos.map((memo, idx) => (
              <button
                key={memo.id}
                type="button"
                className="vm-list-row"
                onClick={() => {
                  setSelectedMemo(memo);
                  setActiveSegmentIdx(0);
                }}
              >
                <span className="vm-list-wave-wrap">
                  <MiniWave index={idx} />
                </span>
                <span className="vm-list-main">
                  <span className="list-card-top">
                    <span className="vm-row-title">{memo.title}</span>
                    <span className="vm-row-dur">{memo.duration}</span>
                  </span>
                  <span className="vm-row-sub">{memo.recordedAt}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
    </div>
  );
}
