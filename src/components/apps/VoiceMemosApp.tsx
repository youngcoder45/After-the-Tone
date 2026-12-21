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
        <div className="list-stack">
          {memos.map((memo) => (
            <button
              key={memo.id}
              type="button"
              className="vm-list-row"
              onClick={() => {
                setSelectedMemo(memo);
                setActiveSegmentIdx(0);
              }}
            >
              <div className="list-card-top">
                <span className="vm-row-title">{memo.title}</span>
                <span className="vm-row-dur">{memo.duration}</span>
              </div>
              <p className="vm-row-sub">
                {memo.recordedAt} · Tap to read transcript
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
