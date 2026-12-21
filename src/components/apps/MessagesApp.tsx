import React, { useState } from "react";
import { MessageThread } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MessagesAppProps {
  threads: MessageThread[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function MessagesApp({
  threads,
  onRecordEvidence,
  onBackHome,
}: MessagesAppProps) {
  const [openThreadId, setOpenThreadId] = useState<string | null>(null);
  const activeThread = threads.find((t) => t.id === openThreadId) ?? null;

  const handleOpenThread = (thread: MessageThread) => {
    setOpenThreadId(thread.id);
    if (thread.evidenceId) {
      onRecordEvidence(thread.evidenceId);
    }
  };

  if (activeThread) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setOpenThreadId(null)}
          >
            <BackArrowIcon />
            Messages
          </button>
          <h1 className="app-title">{activeThread.contact}</h1>
        </div>
        <div className="screen-body">
          <div
            className="thread-list"
            role="log"
            aria-label={`Conversation with ${activeThread.contact}`}
          >
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                className={`msg-bubble ${msg.isOwner ? "mine" : "theirs"}`}
              >
                <span className="msg-meta">
                  {msg.sender}, {msg.time}
                </span>
                <span>{msg.text}</span>
              </div>
            ))}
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
        <h1 className="app-title">Messages</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {threads.map((thread) => {
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                className="list-card-btn"
                onClick={() => handleOpenThread(thread)}
              >
                <div className="list-card-top">
                  <span className="list-card-title">{thread.contact}</span>
                  <span className="list-card-meta">
                    {lastMsg.time}
                    {thread.unread ? " · New" : ""}
                  </span>
                </div>
                <p className="list-card-preview">{lastMsg.text}</p>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
