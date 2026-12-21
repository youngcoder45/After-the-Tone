import React, { useMemo, useState } from "react";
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
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STORY_YEAR = 2024;

interface CalendarDay {
  key: string;
  date: Date;
  dayNumber: number;
  inCurrentMonth: boolean;
  isToday: boolean;
  eventCount: number;
}

function parseDateLabel(label: string): Date | null {
  const match = label.match(/([A-Za-z]+)\s+(\d{1,2})/);
  if (!match) return null;
  const monthIdx = MONTH_NAMES.findIndex((m) =>
    m.toLowerCase().startsWith(match[1].slice(0, 3).toLowerCase())
  );
  const day = Number.parseInt(match[2], 10);
  if (monthIdx < 0 || day < 1 || day > 31) return null;
  return new Date(STORY_YEAR, monthIdx, day);
}

function dateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatSelectedDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function buildMonthGrid(
  anchor: Date,
  viewedMonth: Date,
  eventsByDay: Map<string, CalendarEvent[]>
): CalendarDay[] {
  const first = new Date(viewedMonth.getFullYear(), viewedMonth.getMonth(), 1);
  const offsetFromMonday = (first.getDay() + 6) % 7;
  const gridStart = new Date(first);
  gridStart.setDate(first.getDate() - offsetFromMonday);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const key = dateKey(date);
    return {
      key,
      date,
      dayNumber: date.getDate(),
      inCurrentMonth: date.getMonth() === viewedMonth.getMonth(),
      isToday: key === dateKey(anchor),
      eventCount: eventsByDay.get(key)?.length ?? 0,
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
  const anchor = useMemo(
    () => parseDateLabel(statusDate) ?? new Date(STORY_YEAR, 9, 17),
    [statusDate]
  );
  const [selectedDate, setSelectedDate] = useState<Date>(() =>
    startOfDay(anchor)
  );
  const [viewedMonth, setViewedMonth] = useState<Date>(
    () => new Date(anchor.getFullYear(), anchor.getMonth(), 1)
  );

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach((event) => {
      const date = parseDateLabel(event.dateLabel);
      if (!date) return;
      const key = dateKey(date);
      map.set(key, [...(map.get(key) ?? []), event]);
    });
    return map;
  }, [events]);

  const monthDays = buildMonthGrid(anchor, viewedMonth, eventsByDay);
  const selectedEvents = eventsByDay.get(dateKey(selectedDate)) ?? [];
  const monthHasEvents = events.some((event) => {
    const date = parseDateLabel(event.dateLabel);
    return (
      date &&
      date.getMonth() === viewedMonth.getMonth() &&
      date.getFullYear() === viewedMonth.getFullYear()
    );
  });

  const shiftMonth = (delta: number) => {
    setViewedMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1)
    );
  };

  const goToToday = () => {
    setViewedMonth(new Date(anchor.getFullYear(), anchor.getMonth(), 1));
    setSelectedDate(startOfDay(anchor));
  };

  return (
    <div className="app-view-enter">
      <div className="app-header cal-header">
        <button
          type="button"
          className="app-back-btn cal-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <div className="app-header-center">
          <span className="app-header-kicker">Calendar</span>
          <h1 className="app-title">Month</h1>
        </div>
      </div>

      <div className="screen-body cal-body">
        <div className="cal-toolbar">
          <button
            type="button"
            className="cal-nav-btn"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <h2 className="cal-month-title" aria-live="polite">
            {MONTH_NAMES[viewedMonth.getMonth()]} {viewedMonth.getFullYear()}
          </h2>
          <button
            type="button"
            className="cal-nav-btn"
            aria-label="Next month"
            onClick={() => shiftMonth(1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          <button
            type="button"
            className="cal-today-btn"
            onClick={goToToday}
          >
            Today
          </button>
        </div>

        <div className="cal-month-card">
          <div className="cal-weekday-row" aria-hidden="true">
            {DAY_LABELS.map((label) => (
              <span key={label} className="cal-weekday">
                {label}
              </span>
            ))}
          </div>
          <div className="cal-month-grid" role="grid" aria-label="Month days">
            {monthDays.map((day) => {
              const isSelected = dateKey(day.date) === dateKey(selectedDate);
              const hasEvents = day.eventCount > 0;
              return (
                <button
                  key={day.key}
                  type="button"
                  role="gridcell"
                  className={`cal-month-day${
                    day.inCurrentMonth ? "" : " outside"
                  }${day.isToday ? " today" : ""}${
                    isSelected ? " selected" : ""
                  }${hasEvents ? " has-events" : ""}`}
                  aria-selected={isSelected}
                  aria-label={`${formatSelectedDate(day.date)}${
                    day.isToday ? ", case date" : ""
                  }${hasEvents ? `, ${day.eventCount} event${
                    day.eventCount === 1 ? "" : "s"
                  }` : ", no events"}`}
                  onClick={() => setSelectedDate(startOfDay(day.date))}
                >
                  <span className="cal-day-number">{day.dayNumber}</span>
                  {hasEvents && (
                    <span className="cal-event-dots" aria-hidden="true">
                      {Array.from({
                        length: Math.min(day.eventCount, 3),
                      }).map((_, idx) => (
                        <span key={idx} className="cal-event-dot" />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <p className="cal-month-note">
            {monthHasEvents
              ? "Days with a marker have saved events. Tap any day to view it."
              : "No saved events this month. Tap a marked day or use Today."}
          </p>
        </div>

        <div className="cal-agenda-head">
          <div>
            <span className="app-section-kicker">Schedule</span>
            <h2 className="cal-agenda-date">
              {formatSelectedDate(selectedDate)}
            </h2>
          </div>
          <span className="cal-agenda-count">
            {selectedEvents.length}{" "}
            {selectedEvents.length === 1 ? "event" : "events"}
          </span>
        </div>

        {selectedEvents.length === 0 ? (
          <div className="cal-empty-day">
            <span className="cal-empty-mark" aria-hidden="true">
              0
            </span>
            <p className="cal-empty-title">No events on this day</p>
            <p className="cal-empty-text">
              This date is clear. Go back to a marked day to read its saved
              events.
            </p>
          </div>
        ) : (
          <div className="list-stack">
            {selectedEvents.map((event) => {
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
                  <div className="cal-event-time">
                    <span className="cal-event-time-text">
                      {event.timeRange.split(" - ")[0]}
                    </span>
                    <span className="cal-event-duration">
                      {event.timeRange.split(" - ")[1]
                        ? `to ${event.timeRange.split(" - ")[1]}`
                        : ""}
                    </span>
                  </div>
                  <div className="cal-event-stripe" aria-hidden="true" />
                  <div className="cal-event-content">
                    <h3 className="calendar-title">{event.title}</h3>
                    <p className="calendar-meta">{event.location}</p>
                    <p className="calendar-note">{event.note}</p>
                  </div>
                  {isHighlighted && <CluePinBadge />}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
