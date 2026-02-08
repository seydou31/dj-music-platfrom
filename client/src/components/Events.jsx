import { useState, useEffect } from "react";
import { getEvents } from "../utils/api";
import EventCard from "./EventCard";
import "../blocks/events.css";

function Events() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <div className="events__loading">Loading events...</div>;
  }

  return (
    <section className="events">
      <div className="events__container">
        <h2 className="events__title">Upcoming Events</h2>
        <p className="events__subtitle">Catch me live at these upcoming shows</p>

        {events.length === 0 ? (
          <p className="events__empty">No upcoming events. Stay tuned!</p>
        ) : (
          <div className="events__grid">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Events;
