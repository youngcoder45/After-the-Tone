import React from "react";
import { ENDINGS } from "@/data/caseData";

interface IntroScreenProps {
  hasSavedProgress: boolean;
  storageAvailable: boolean;
  onStart: () => void;
  onResume?: () => void;
}

export function IntroScreen({
  hasSavedProgress,
  storageAvailable,
  onStart,
  onResume,
}: IntroScreenProps) {
  return (
    <main className="story-card">
      <p className="story-kicker">Interactive Mystery</p>
      <h1 className="story-title">After the Tone</h1>
      <div className="story-prose">
        <p>
          It is late evening on a nearly empty commuter train. On the seat
          across from you sits an unlocked phone with a muted blue case.
        </p>
        <p>
          The screen wakes to a missed message. Its owner, photographer Mira
          Sen, appears to have left the phone behind on purpose. Explore her
          apps to understand why she disappeared from contact before deciding
          how to answer the person looking for her.
        </p>
      </div>
      {!storageAvailable && (
        <p className="story-note">
          Browser storage is unavailable in this session. Refreshing the page
          will restart the case.
        </p>
      )}
      <div className="story-actions">
        <button type="button" className="btn-primary" onClick={onStart}>
          {hasSavedProgress ? "Start new case" : "Pick up the phone"}
        </button>
        {hasSavedProgress && onResume && (
          <button type="button" className="btn-secondary" onClick={onResume}>
            Resume previous case
          </button>
        )}
      </div>
    </main>
  );
}

interface ReviewScreenProps {
  onBackToPhone: () => void;
  onChoose: (choice: "A" | "B") => void;
}

export function ReviewScreen({ onBackToPhone, onChoose }: ReviewScreenProps) {
  return (
    <main className="story-card">
      <p className="story-kicker">Case Review</p>
      <h1 className="story-title">What you found</h1>
      <div className="story-prose">
        <p>
          Before replying to Aarav, you review the three pieces of evidence
          from Mira&apos;s phone:
        </p>
      </div>

      <ul className="evidence-list" aria-label="Discovered evidence summary">
        <li className="evidence-item">
          <span className="evidence-source">Messages with Aarav</span>
          <p className="evidence-fact">
            A demolition notice was posted for the Orion cinema on Friday. Mira
            planned to retrieve photographs from the projection room tonight and
            asked Aarav not to tell anyone yet. Aarav is now waiting outside
            with her phone going to voicemail.
          </p>
        </li>
        <li className="evidence-item">
          <span className="evidence-source">Photo: Negatives — Projection Room</span>
          <p className="evidence-fact">
            Mira documented a blue archival box labeled &quot;Negatives —
            Projection Room&quot; stored on a shelf inside the cinema.
          </p>
        </li>
        <li className="evidence-item">
          <span className="evidence-source">Note: If the room is open</span>
          <p className="evidence-fact">
            Mira wrote that if the projection room had already been opened, she
            would leave her phone on the train, meet Leela at the café, and
            hold off on sending the negatives until she knew who entered.
          </p>
        </li>
      </ul>

      <div className="story-prose">
        <p>Aarav is still waiting for a reply. What do you send?</p>
      </div>

      <div className="choice-group">
        <button
          type="button"
          className="choice-button"
          onClick={() => onChoose("A")}
        >
          <span className="choice-tag">Option A</span>
          <span className="choice-text">{ENDINGS.A.choiceLabel}</span>
        </button>
        <button
          type="button"
          className="choice-button"
          onClick={() => onChoose("B")}
        >
          <span className="choice-tag">Option B</span>
          <span className="choice-text">{ENDINGS.B.choiceLabel}</span>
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
  choice: "A" | "B";
  onRestart: () => void;
}

export function EndingScreen({ choice, onRestart }: EndingScreenProps) {
  const ending = ENDINGS[choice];

  return (
    <main className="story-card">
      <p className="story-kicker">Resolution</p>
      <h1 className="story-title">{ending.heading}</h1>
      <div className="story-prose">
        {ending.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className="story-actions">
        <button type="button" className="btn-primary" onClick={onRestart}>
          Restart case
        </button>
      </div>
    </main>
  );
}
