import React from "react";
import { CalendarEvent, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface CalendarAppProps {
  events: CalendarEvent[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

const WEEK_DAYS = [
  { label: "M", num: "14" },
  { label: "T", num: "15" },
  { label: "W", num: "16" },
  { label: "T", num: "17", active: true },
  { label: "F", num: "18" },
  { label: "S", num: "19" },
  { label: "S", num: "20" },
];

export function CalendarApp({
  events,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: CalendarAppProps) {
  return (
    <div className="app-view-enter">
      <div className="app-header">
        <button
          type="button"
          className="app-back-btn cal-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Calendar</h1>
      </div>
      <div className="cal-week-strip" aria-hidden="true">
        {WEEK_DAYS.map((day, idx) => (
          <div key={idx} className={`cal-day-cell${day.active ? " active" : ""}`}>
            <span className="cal-day-letter">{day.label}</span>
            <span className="cal-day-num">{day.num}</span>
          </div>
        ))}
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {events.map((event) => {
            const isHighlighted = Boolean(
              event.evidenceId && discoveredEvidence.includes(event.evidenceId)
            );
            const canHighlight =
              toolMode === "highlighter" && Boolean(event.evidenceId);

            return (
              <article
                key={event.id}
                className={`cal-event-block${
                  canHighlight ? " highlight-target" : ""
                }${isHighlighted ? " is-highlighted" : ""}`}
                onClick={() => {
                  if (canHighlight && event.evidenceId) {
                    onRecordEvidence(event.evidenceId);
                  }
                }}
              >
                <div className="cal-event-stripe" aria-hidden="true" />
                <div className="cal-event-content">
                  <p className="calendar-date">
                    {event.dateLabel} · {event.timeRange}
                  </p>
                  <h2 className="calendar-title">{event.title}</h2>
                  <p className="calendar-meta">{event.location}</p>
                  <p className="calendar-note">{event.note}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
