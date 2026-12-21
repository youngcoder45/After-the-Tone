import React, { useState } from "react";
import { VoiceMemoEntry } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface VoiceMemosAppProps {
  memos: VoiceMemoEntry[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function VoiceMemosApp({
  memos,
  onRecordEvidence,
  onBackHome,
}: VoiceMemosAppProps) {
  const [selectedMemo, setSelectedMemo] = useState<VoiceMemoEntry | null>(null);

  const handleOpenMemo = (memo: VoiceMemoEntry) => {
    setSelectedMemo(memo);
    if (memo.evidenceId) {
      onRecordEvidence(memo.evidenceId);
    }
  };

  if (selectedMemo) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setSelectedMemo(null)}
          >
            <BackArrowIcon />
            Memos
          </button>
          <h1 className="app-title">{selectedMemo.title}</h1>
        </div>
        <div className="screen-body">
          <div className="note-detail">
            <h2 className="note-detail-title">{selectedMemo.title}</h2>
            <p className="note-detail-date">
              {selectedMemo.recordedAt} · Duration {selectedMemo.duration} · Transcript
            </p>
            <div className="transcript-list">
              {selectedMemo.segments.map((seg, idx) => (
                <div key={idx} className="transcript-row">
                  <span className="transcript-time">{seg.timestamp}</span>
                  <div>
                    <span className="transcript-speaker">{seg.speaker}: </span>
                    <span>{seg.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Voice Memos</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {memos.map((memo) => (
            <button
              key={memo.id}
              type="button"
              className="list-card-btn"
              onClick={() => handleOpenMemo(memo)}
            >
              <div className="list-card-top">
                <span className="list-card-title">{memo.title}</span>
                <span className="list-card-meta">{memo.duration}</span>
              </div>
              <p className="list-card-preview">
                {memo.recordedAt} · Open transcript
              </p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
