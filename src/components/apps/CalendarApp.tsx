import React from "react";
import { CalendarEvent, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface CalendarAppProps {
  events: CalendarEvent[];
  statusDate: string;
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];

interface WeekDay {
  letter: string;
  num: string;
  active: boolean;
}

// The case dates are written like "Thursday, Oct 17". The story calendar is
// fixed for the game, so 2024 is used to compute the Monday-first week strip.
function buildWeekDays(statusDate: string): WeekDay[] {
  const match = statusDate.match(/([A-Za-z]+),\s+([A-Za-z]+)\s+(\d{1,2})/);
  let anchor = new Date(2024, 9, 17);

  if (match) {
    const monthIdx = MONTH_NAMES.findIndex(
      (m) => m.toLowerCase() === match[2].slice(0, 3).toLowerCase()
    );
    const day = Number.parseInt(match[3], 10);
    if (monthIdx >= 0 && day >= 1 && day <= 31) {
      anchor = new Date(2024, monthIdx, day);
    }
  }

  const offsetFromMonday = (anchor.getDay() + 6) % 7;
  const monday = new Date(anchor);
  monday.setDate(anchor.getDate() - offsetFromMonday);

  return DAY_LETTERS.map((letter, idx) => {
    const cell = new Date(monday);
    cell.setDate(monday.getDate() + idx);
    return {
      letter,
      num: String(cell.getDate()),
      active:
        cell.getFullYear() === anchor.getFullYear() &&
        cell.getMonth() === anchor.getMonth() &&
        cell.getDate() === anchor.getDate(),
    };
  });
}

export function CalendarApp({
  events,
  statusDate,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: CalendarAppProps) {
  const weekDays = buildWeekDays(statusDate);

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
        {weekDays.map((day, idx) => (
          <div key={idx} className={`cal-day-cell${day.active ? " active" : ""}`}>
            <span className="cal-day-letter">{day.letter}</span>
            <span className="cal-day-num">{day.num}</span>
          </div>
        ))}
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {events.map((event) => {
            const clueId = event.evidenceId ?? event.id;
            const isHighlighted = discoveredEvidence.includes(clueId);
            const canHighlight = toolMode === "highlighter";

            const handlePin = () => {
              if (canHighlight) {
                onRecordEvidence(clueId);
              }
            };

            return (
              <article
                key={event.id}
                className={`cal-event-block clue-target${
                  canHighlight ? " highlight-target" : ""
                }${isHighlighted ? " is-highlighted" : ""}`}
                role={canHighlight ? "button" : undefined}
                tabIndex={canHighlight ? 0 : undefined}
                aria-label={
                  canHighlight ? `Pin calendar event: ${event.title}` : undefined
                }
                onClick={handlePin}
                onKeyDown={
                  canHighlight ? (e) => clueKeyDown(e, handlePin) : undefined
                }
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
                {isHighlighted && <CluePinBadge />}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
