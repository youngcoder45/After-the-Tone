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
    <main className="story-card">
      <p className="story-kicker">{levelConfig.caseCode} · Review</p>
      <h2 className="story-title">What you found</h2>
      <div className="story-prose">
        <p>
          Before deciding how to respond, you review the key evidence from{" "}
          {levelConfig.owner}&apos;s phone:
        </p>
      </div>

      <ul className="evidence-list" aria-label="Discovered evidence summary">
        {levelConfig.reviewSummary.map((item, idx) => (
          <li key={idx} className="evidence-item">
            <span className="evidence-source">{item.source}</span>
            <p className="evidence-fact">{item.fact}</p>
          </li>
        ))}
      </ul>

      <div className="story-prose">
        <p>{levelConfig.reviewPrompt}</p>
      </div>

      <div className="choice-group">
        <button
          type="button"
          className="choice-button"
          onClick={() => onChoose("A")}
        >
          <span className="choice-tag">Option A</span>
          <span className="choice-text">
            {levelConfig.endings.A.choiceLabel}
          </span>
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
      <span className="ending-stamp" aria-hidden="true">
        Case closed
      </span>
      <p className="story-kicker">{levelConfig.caseCode} · Resolution</p>
      <h2 className="story-title">{ending.heading}</h2>
      <div className="story-prose">
        {ending.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="ending-stats-row">
        <span>Time taken: {formatDuration(elapsedSeconds)}</span>
        <span>Hints used: {hintsUsed}</span>
      </div>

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
