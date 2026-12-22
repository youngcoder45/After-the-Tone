import React from "react";
import { LEVEL_NUMBERS, LevelConfig, LevelNumber } from "@/data/levelsData";
import { formatDuration } from "@/lib/gameState";

interface ReviewScreenProps {
  levelConfig: LevelConfig;
  onBackToPhone: () => void;
  onChoose: (choice: "A" | "B") => void;
}

export function ReviewScreen({
  levelConfig,
  onBackToPhone,
  onChoose,
}: ReviewScreenProps) {
  return (
    <main className="story-card story-card-review">
      <div className="story-file-head">
        <div>
          <p className="story-kicker">
            {levelConfig.caseCode} · Case file review
          </p>
          <h2 className="story-title">What you found</h2>
          <p className="story-subtitle">
            {levelConfig.title} · {levelConfig.owner}, {levelConfig.ownerRole}
          </p>
        </div>
        <div className="story-file-stamp" aria-hidden="true">
          <span>Review</span>
          <strong>Ready</strong>
          <span>Chain verified</span>
        </div>
      </div>

      <div className="story-prose">
        <p>
          Before deciding how to respond, you review the key evidence from{" "}
          {levelConfig.owner}&apos;s phone:
        </p>
      </div>

      <div className="review-layout">
        <ol className="evidence-list" aria-label="Discovered evidence summary">
          {levelConfig.reviewSummary.map((item, idx) => (
            <li key={idx} className="evidence-item">
              <span className="evidence-exhibit" aria-hidden="true">
                Exhibit {String.fromCharCode(65 + idx)}
              </span>
              <div className="evidence-body">
                <span className="evidence-source">{item.source}</span>
                <p className="evidence-fact">{item.fact}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="review-chain-card" aria-label="Evidence chain status">
          <span className="review-chain-kicker">Evidence chain</span>
          <p className="review-chain-count">
            {levelConfig.requiredEvidenceIds.length} key clues
          </p>
          <ul className="review-chain-list">
            <li>Every key clue is pinned to the board.</li>
            <li>All pinned key clues form one connected chain.</li>
            <li>Extra cards do not affect this review.</li>
          </ul>
          <p className="review-chain-note">
            Nothing in the phone has been changed. Both choices below are
            presented as written; neither is marked right or wrong.
          </p>
        </aside>
      </div>

      <div className="story-prose review-prompt-block">
        <p>{levelConfig.reviewPrompt}</p>
      </div>

      <div className="choice-group" role="group" aria-label="Choose a response">
        <button
          type="button"
          className="choice-button"
          onClick={() => onChoose("A")}
        >
          <span className="choice-tag">Option A</span>
          <span className="choice-text">
            {levelConfig.endings.A.choiceLabel}
          </span>
          <span className="choice-hint">Choose this response</span>
        </button>
        <button
          type="button"
          className="choice-button"
          onClick={() => onChoose("B")}
        >
          <span className="choice-tag">Option B</span>
          <span className="choice-text">
            {levelConfig.endings.B.choiceLabel}
          </span>
          <span className="choice-hint">Choose this response</span>
        </button>
      </div>

      <div className="story-actions">
        <button type="button" className="btn-secondary" onClick={onBackToPhone}>
          Return to phone
        </button>
      </div>
    </main>
  );
}

interface EndingScreenProps {
  levelConfig: LevelConfig;
  choice: "A" | "B";
  elapsedSeconds: number;
  hintsUsed: number;
  onRestart: () => void;
  onNextLevel?: (nextLevel: LevelNumber) => void;
}

export function EndingScreen({
  levelConfig,
  choice,
  elapsedSeconds,
  hintsUsed,
  onRestart,
  onNextLevel,
}: EndingScreenProps) {
  const ending = levelConfig.endings[choice];
  const currentIndex = LEVEL_NUMBERS.indexOf(levelConfig.level);
  const nextLevel =
    currentIndex >= 0 && currentIndex < LEVEL_NUMBERS.length - 1
      ? LEVEL_NUMBERS[currentIndex + 1]
      : null;

  return (
    <main className="story-card story-card-ending">
      <div className="ending-letter">
        <div className="ending-letter-head">
          <div>
            <p className="story-kicker">
              {levelConfig.caseCode} · Resolution · Epilogue
            </p>
            <p className="ending-case-line">
              {levelConfig.title} · {levelConfig.owner}
            </p>
          </div>
          <span className="ending-stamp" aria-hidden="true">
            Case closed
          </span>
        </div>

        <div className="ending-choice-recap">
          <span className="ending-choice-tag">Option {choice}</span>
          <span className="ending-choice-text">{ending.choiceLabel}</span>
        </div>

        <h2 className="story-title">{ending.heading}</h2>
        <div className="story-prose ending-prose">
          {ending.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="ending-signoff" aria-hidden="true">
          <span>Recovered Devices Bureau</span>
          <span>File closed · {levelConfig.caseCode}</span>
        </div>
      </div>

      <div className="ending-stats-row">
        <div className="ending-stat">
          <span className="ending-stat-label">Time on case</span>
          <span className="ending-stat-value">
            {formatDuration(elapsedSeconds)}
          </span>
        </div>
        <div className="ending-stat">
          <span className="ending-stat-label">Hints used</span>
          <span className="ending-stat-value">{hintsUsed}</span>
        </div>
        <div className="ending-stat">
          <span className="ending-stat-label">Decision</span>
          <span className="ending-stat-value">Option {choice}</span>
        </div>
      </div>

      <p className="ending-neutral-note">
        Both responses are complete endings. Neither is marked right or wrong.
      </p>

      <div className="story-actions">
        {nextLevel && onNextLevel && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNextLevel(nextLevel)}
          >
            Continue to Case 0{nextLevel}
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={onRestart}>
          Replay {levelConfig.caseCode}
        </button>
      </div>
    </main>
  );
}
