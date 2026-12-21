import React from "react";
import { CalendarEvent } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface CalendarAppProps {
  events: CalendarEvent[];
  onBackHome: () => void;
}

export function CalendarApp({ events, onBackHome }: CalendarAppProps) {
  return (
    <>
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Calendar</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {events.map((event) => (
            <article key={event.id} className="calendar-card">
              <p className="calendar-date">
                {event.dateLabel}, {event.timeRange}
              </p>
              <h2 className="calendar-title">{event.title}</h2>
              <p className="calendar-meta">{event.location}</p>
              <p className="calendar-note">{event.note}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
