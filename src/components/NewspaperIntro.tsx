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
    <main
      className="newspaper-stage"
      aria-label={`${levelConfig.caseCode} briefing`}
    >
      <article className="newspaper-sheet">
        <header className="newspaper-masthead">
          <div className="newspaper-meta-bar">
            <span>{newspaper.dateLine}</span>
            <span>{levelConfig.caseCode.toUpperCase()}</span>
          </div>
          <div className="newspaper-title-row">
            <span className="newspaper-ear" aria-hidden="true">
              Late edition
            </span>
            <h2 className="newspaper-title">{newspaper.paperName}</h2>
            <span className="newspaper-ear right" aria-hidden="true">
              Price · one read
            </span>
          </div>
          <div className="newspaper-rule-double" aria-hidden="true" />
        </header>

        <div className="newspaper-headline-block">
          <span className="newspaper-section-tag">City desk · Case briefing</span>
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

        <div className="newspaper-intake-grid">
          <div className="police-dispatch-box">
            <span className="police-stamp">Recovered device briefing</span>
            <p>{newspaper.policeNote}</p>
          </div>

          <aside
            className="intake-dossier"
            aria-label="Recovered device intake record"
          >
            <div className="intake-dossier-head">
              <span className="intake-dossier-kicker">Intake record</span>
              <span className="intake-dossier-code">{levelConfig.caseCode}</span>
            </div>
            <dl className="intake-dossier-list">
              <div>
                <dt>Device owner</dt>
                <dd>{levelConfig.owner}</dd>
              </div>
              <div>
                <dt>Occupation</dt>
                <dd>{levelConfig.ownerRole}</dd>
              </div>
              <div>
                <dt>Recovered</dt>
                <dd>
                  {levelConfig.statusDate} · {levelConfig.statusTime}
                </dd>
              </div>
              <div>
                <dt>Carrier</dt>
                <dd>{levelConfig.carrierText}</dd>
              </div>
              <div>
                <dt>Apps installed</dt>
                <dd>{levelConfig.apps.length} read-only apps</dd>
              </div>
              <div>
                <dt>Key clues</dt>
                <dd>{levelConfig.requiredEvidenceIds.length} to link</dd>
              </div>
            </dl>
            <div className="intake-dossier-stamp" aria-hidden="true">
              <span>Evidence</span>
              <strong>Sealed</strong>
              <span>Do not alter</span>
            </div>
          </aside>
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
            <button
              type="button"
              className="btn-secondary-dark"
              onClick={onResume}
            >
              Resume Analysis
            </button>
          )}
          <span className="newspaper-action-note">
            {hasSavedProgress
              ? "Resuming keeps your board, notes, and timer."
              : "Read the clipping, then unlock the phone."}
          </span>
        </footer>
      </article>
    </main>
  );
}
