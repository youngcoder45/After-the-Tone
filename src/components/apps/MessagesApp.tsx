import React, { useState } from "react";
import { AARAV_MESSAGES } from "@/data/caseData";
import { BackArrowIcon } from "@/components/Icons";

interface MessagesAppProps {
  clueFound: boolean;
  onDiscoverClue: () => void;
  onBackHome: () => void;
}

export function MessagesApp({
  clueFound,
  onDiscoverClue,
  onBackHome,
}: MessagesAppProps) {
  const [openThread, setOpenThread] = useState(false);

  const handleOpenAarav = () => {
    setOpenThread(true);
    onDiscoverClue();
  };

  if (openThread) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setOpenThread(false)}
          >
            <BackArrowIcon />
            Messages
          </button>
          <h1 className="app-title">Aarav</h1>
        </div>
        <div className="screen-body">
          <div className="thread-list" role="log" aria-label="Conversation with Aarav">
            {AARAV_MESSAGES.map((msg) => (
              <div
                key={msg.id}
                className={`msg-bubble ${msg.sender === "Mira" ? "mine" : "theirs"}`}
              >
                <span className="msg-meta">
                  {msg.sender}, {msg.time}
                </span>
                <span>{msg.text}</span>
              </div>
            ))}
          </div>
          <div className="clue-banner" role="status">
            Clue recorded: Aarav&apos;s messages about the Orion and the blue box.
          </div>
        </div>
      </>
    );
  }

  const lastMessage = AARAV_MESSAGES[AARAV_MESSAGES.length - 1];

  return (
    <>
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Messages</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          <button
            type="button"
            className="list-card-btn"
            onClick={handleOpenAarav}
          >
            <div className="list-card-top">
              <span className="list-card-title">Aarav</span>
              <span className="list-card-meta">
                {lastMessage.time}
                {clueFound ? " (Read)" : " (Unread)"}
              </span>
            </div>
            <p className="list-card-preview">{lastMessage.text}</p>
          </button>
        </div>
      </div>
    </>
  );
}
