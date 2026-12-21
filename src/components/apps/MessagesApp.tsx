import React, { useState } from "react";
import { MessageThread, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MessagesAppProps {
  threads: MessageThread[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function MessagesApp({
  threads,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: MessagesAppProps) {
  const [openThreadId, setOpenThreadId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const activeThread = threads.find((t) => t.id === openThreadId) ?? null;

  if (activeThread) {
    const isHighlighted = Boolean(
      activeThread.evidenceId &&
        discoveredEvidence.includes(activeThread.evidenceId)
    );
    const canHighlight =
      toolMode === "highlighter" && Boolean(activeThread.evidenceId);

    const handleHighlightThread = () => {
      if (canHighlight && activeThread.evidenceId) {
        onRecordEvidence(activeThread.evidenceId);
      }
    };

    return (
      <div className="app-view-enter">
        <div className="app-header msg-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setOpenThreadId(null)}
          >
            <BackArrowIcon />
            Messages
          </button>
          <div className="msg-header-contact">
            <span className="avatar-circle small" aria-hidden="true">
              {getInitials(activeThread.contact)}
            </span>
            <div>
              <h1 className="app-title">{activeThread.contact}</h1>
              {activeThread.role && (
                <span className="msg-header-role">{activeThread.role}</span>
              )}
            </div>
          </div>
        </div>
        <div className="screen-body msg-thread-bg">
          <div className="msg-date-divider">
            <span>Today</span>
          </div>
          <div
            className={`thread-list${canHighlight ? " highlight-target" : ""}${
              isHighlighted ? " is-highlighted" : ""
            }`}
            role="log"
            aria-label={`Conversation with ${activeThread.contact}`}
            onClick={handleHighlightThread}
          >
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                className={`msg-bubble ${msg.isOwner ? "mine" : "theirs"}`}
              >
                <span className="msg-text">{msg.text}</span>
                <span className="msg-time-stamp">
                  {msg.sender} · {msg.time}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="msg-compose-readonly" aria-label="Read-only message field">
          <span className="msg-compose-pill">
            {canHighlight
              ? "Click thread to highlight & pin"
              : isHighlighted
              ? "Pinned to Evidence Board"
              : "Recovered device · Read-only thread"}
          </span>
        </div>
      </div>
    );
  }

  const filteredThreads = threads.filter(
    (t) =>
      t.contact.toLowerCase().includes(query.trim().toLowerCase()) ||
      t.messages.some((m) =>
        m.text.toLowerCase().includes(query.trim().toLowerCase())
      )
  );

  return (
    <div className="app-view-enter">
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Messages</h1>
      </div>
      <div className="screen-body">
        <div className="app-search-wrap">
          <input
            type="search"
            className="app-search-input"
            placeholder="Search messages"
            aria-label="Search messages"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="ios-list-group">
          {filteredThreads.length === 0 ? (
            <p className="app-empty-state">No matching conversations.</p>
          ) : (
            filteredThreads.map((thread) => {
              const lastMsg = thread.messages[thread.messages.length - 1];
              return (
                <button
                  key={thread.id}
                  type="button"
                  className="ios-list-row"
                  onClick={() => setOpenThreadId(thread.id)}
                >
                  <span
                    className={`unread-dot${thread.unread ? " active" : ""}`}
                    aria-hidden="true"
                  />
                  <span className="avatar-circle" aria-hidden="true">
                    {getInitials(thread.contact)}
                  </span>
                  <div className="ios-row-main">
                    <div className="list-card-top">
                      <span className="list-card-title">{thread.contact}</span>
                      <span className="list-card-meta">{lastMsg.time}</span>
                    </div>
                    <p className="list-card-preview">{lastMsg.text}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
