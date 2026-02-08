import { UPLOADS_URL } from "../utils/constants";
import "../blocks/events.css";

function EventCard({ event }) {
  const imageSrc = event.image ? `${UPLOADS_URL}/${event.image}` : null;
  const eventDate = new Date(event.date);
  const month = eventDate.toLocaleString("default", { month: "short" }).toUpperCase();
  const day = eventDate.getDate();

  return (
    <div className="event-card">
      <div className="event-card__date-badge">
        <span className="event-card__month">{month}</span>
        <span className="event-card__day">{day}</span>
      </div>
      {imageSrc ? (
        <img src={imageSrc} alt={event.title} className="event-card__image" />
      ) : (
        <div className="event-card__image-placeholder"></div>
      )}
      <div className="event-card__content">
        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__venue">{event.venue}</p>
        {event.location && <p className="event-card__location">{event.location}</p>}
        {event.time && <p className="event-card__time">{event.time}</p>}
        {event.description && <p className="event-card__desc">{event.description}</p>}
        {event.ticketLink && (
          <a
            href={event.ticketLink}
            target="_blank"
            rel="noopener noreferrer"
            className="event-card__ticket-btn"
          >
            Get Tickets
          </a>
        )}
      </div>
    </div>
  );
}

export default EventCard;
