import React from "react";
import { LevelConfig } from "@/data/levelsData";

interface NewspaperIntroProps {
  levelConfig: LevelConfig;
  hasSavedProgress: boolean;
  storageAvailable: boolean;
  onStart: () => void;
  onResume?: () => void;
}

export function NewspaperIntro({
  levelConfig,
  hasSavedProgress,
  storageAvailable,
  onStart,
  onResume,
}: NewspaperIntroProps) {
  const { newspaper } = levelConfig;

  return (
    <main className="newspaper-stage" aria-label={`${levelConfig.caseCode} briefing`}>
      <article className="newspaper-sheet">
        <header className="newspaper-masthead">
          <div className="newspaper-meta-bar">
            <span>{newspaper.dateLine}</span>
            <span>{levelConfig.caseCode.toUpperCase()}</span>
          </div>
          <h2 className="newspaper-title">{newspaper.paperName}</h2>
          <div className="newspaper-rule-double" aria-hidden="true" />
        </header>

        <div className="newspaper-headline-block">
          <h3 className="newspaper-headline">{newspaper.headline}</h3>
          <p className="newspaper-subheadline">{newspaper.subheadline}</p>
          <p className="newspaper-byline">{newspaper.byline}</p>
        </div>

        <div className="newspaper-columns">
          {newspaper.columns.map((col, idx) => (
            <p key={idx} className={idx === 0 ? "drop-cap" : undefined}>
              {col}
            </p>
          ))}
        </div>

        <div className="police-dispatch-box">
          <span className="police-stamp">RECOVERED DEVICE BRIEFING</span>
          <p>{newspaper.policeNote}</p>
        </div>

        {!storageAvailable && (
          <p className="newspaper-warning">
            Browser storage is unavailable in this session. Refreshing restarts
            the case.
          </p>
        )}

        <footer className="newspaper-actions">
          <button type="button" className="btn-primary" onClick={onStart}>
            {hasSavedProgress ? "Start Case Fresh" : "Examine Recovered Phone"}
          </button>
          {hasSavedProgress && onResume && (
            <button type="button" className="btn-secondary-dark" onClick={onResume}>
              Resume Analysis
            </button>
          )}
        </footer>
      </article>
    </main>
  );
}
