import { useState, useEffect } from "react";
import {
  getTracks, createTrack, deleteTrack,
  getEvents, createEvent, updateEvent, deleteEvent,
  getArtists, createArtist, updateArtist, deleteArtist,
  getBookings, updateBookingStatus,
} from "../utils/api";
import { UPLOADS_URL } from "../utils/constants";
import "../blocks/admin.css";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("music");
  const [tracks, setTracks] = useState([]);
  const [events, setEvents] = useState([]);
  const [artists, setArtists] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    getTracks().then(setTracks).catch(console.error);
    getEvents().then(setEvents).catch(console.error);
    getArtists().then(setArtists).catch(console.error);
    getBookings().then(setBookings).catch(console.error);
  };

  // --- MUSIC TAB ---
  const handleAddTrack = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    createTrack(formData)
      .then((track) => {
        setTracks((prev) => [track, ...prev]);
        form.reset();
      })
      .catch(console.error);
  };

  const handleDeleteTrack = (id) => {
    if (!window.confirm("Delete this track?")) return;
    deleteTrack(id)
      .then(() => setTracks((prev) => prev.filter((t) => t._id !== id)))
      .catch(console.error);
  };

  // --- EVENTS TAB ---
  const handleAddEvent = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    createEvent(formData)
      .then((event) => {
        setEvents((prev) => [event, ...prev]);
        form.reset();
      })
      .catch(console.error);
  };

  const handleDeleteEvent = (id) => {
    if (!window.confirm("Delete this event?")) return;
    deleteEvent(id)
      .then(() => setEvents((prev) => prev.filter((e) => e._id !== id)))
      .catch(console.error);
  };

  // --- ARTISTS TAB ---
  const handleAddArtist = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    createArtist(formData)
      .then((artist) => {
        setArtists((prev) => [artist, ...prev]);
        form.reset();
      })
      .catch(console.error);
  };

  const handleDeleteArtist = (id) => {
    if (!window.confirm("Delete this artist?")) return;
    deleteArtist(id)
      .then(() => setArtists((prev) => prev.filter((a) => a._id !== id)))
      .catch(console.error);
  };

  // --- BOOKINGS TAB ---
  const handleUpdateBooking = (id, status) => {
    updateBookingStatus(id, status)
      .then((updated) => {
        setBookings((prev) => prev.map((b) => (b._id === updated._id ? updated : b)));
      })
      .catch(console.error);
  };

  const tabs = [
    { id: "music", label: "Music" },
    { id: "events", label: "Events" },
    { id: "artists", label: "Artists" },
    { id: "bookings", label: "Bookings" },
  ];

  return (
    <section className="admin">
      <div className="admin__container">
        <h2 className="admin__title">Admin Dashboard</h2>

        <div className="admin__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`admin__tab ${activeTab === tab.id ? "admin__tab_active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* MUSIC TAB */}
        {activeTab === "music" && (
          <div className="admin__panel">
            <h3 className="admin__panel-title">Add New Track</h3>
            <form onSubmit={handleAddTrack} className="admin__form">
              <input name="title" placeholder="Title" required className="admin__input" />
              <input name="artist" placeholder="Artist" required className="admin__input" />
              <input name="genre" placeholder="Genre" className="admin__input" />
              <input name="price" type="number" step="0.01" placeholder="Price" required className="admin__input" />
              <input name="duration" placeholder="Duration (e.g., 3:45)" className="admin__input" />
              <div className="admin__file-group">
                <label className="admin__label">Audio File:
                  <input name="audio" type="file" accept=".mp3,.wav,.ogg,.flac,.m4a,.aac" className="admin__file" />
                </label>
                <label className="admin__label">Cover Image:
                  <input name="cover" type="file" accept=".jpg,.jpeg,.png,.webp" className="admin__file" />
                </label>
              </div>
              <label className="admin__checkbox">
                <input name="featured" type="checkbox" value="true" /> Featured
              </label>
              <button type="submit" className="admin__submit">Add Track</button>
            </form>

            <h3 className="admin__panel-title">All Tracks ({tracks.length})</h3>
            <div className="admin__list">
              {tracks.map((track) => (
                <div key={track._id} className="admin__item">
                  <div className="admin__item-info">
                    <strong>{track.title}</strong> - {track.artist}
                    <span className="admin__item-meta"> | ${track.price.toFixed(2)} | {track.genre}</span>
                  </div>
                  <button className="admin__delete-btn" onClick={() => handleDeleteTrack(track._id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EVENTS TAB */}
        {activeTab === "events" && (
          <div className="admin__panel">
            <h3 className="admin__panel-title">Add New Event</h3>
            <form onSubmit={handleAddEvent} className="admin__form">
              <input name="title" placeholder="Event Title" required className="admin__input" />
              <textarea name="description" placeholder="Description" className="admin__textarea" />
              <div className="admin__row">
                <input name="date" type="date" required className="admin__input" />
                <input name="time" placeholder="Time (e.g., 9:00 PM)" className="admin__input" />
              </div>
              <input name="venue" placeholder="Venue" required className="admin__input" />
              <input name="location" placeholder="Location" className="admin__input" />
              <input name="ticketLink" placeholder="Ticket Link (URL)" className="admin__input" />
              <label className="admin__label">Event Image:
                <input name="image" type="file" accept=".jpg,.jpeg,.png,.webp" className="admin__file" />
              </label>
              <label className="admin__checkbox">
                <input name="featured" type="checkbox" value="true" /> Featured
              </label>
              <button type="submit" className="admin__submit">Add Event</button>
            </form>

            <h3 className="admin__panel-title">All Events ({events.length})</h3>
            <div className="admin__list">
              {events.map((event) => (
                <div key={event._id} className="admin__item">
                  <div className="admin__item-info">
                    <strong>{event.title}</strong> - {event.venue}
                    <span className="admin__item-meta"> | {new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <button className="admin__delete-btn" onClick={() => handleDeleteEvent(event._id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTISTS TAB */}
        {activeTab === "artists" && (
          <div className="admin__panel">
            <h3 className="admin__panel-title">Add New Artist</h3>
            <form onSubmit={handleAddArtist} className="admin__form">
              <input name="name" placeholder="Artist Name" required className="admin__input" />
              <textarea name="bio" placeholder="Bio" className="admin__textarea" />
              <input name="genre" placeholder="Genre" className="admin__input" />
              <input name="instagram" placeholder="Instagram URL" className="admin__input" />
              <input name="twitter" placeholder="Twitter URL" className="admin__input" />
              <input name="spotify" placeholder="Spotify URL" className="admin__input" />
              <input name="soundcloud" placeholder="SoundCloud URL" className="admin__input" />
              <label className="admin__label">Artist Photo:
                <input name="image" type="file" accept=".jpg,.jpeg,.png,.webp" className="admin__file" />
              </label>
              <label className="admin__checkbox">
                <input name="featured" type="checkbox" value="true" /> Featured
              </label>
              <button type="submit" className="admin__submit">Add Artist</button>
            </form>

            <h3 className="admin__panel-title">All Artists ({artists.length})</h3>
            <div className="admin__list">
              {artists.map((artist) => (
                <div key={artist._id} className="admin__item">
                  <div className="admin__item-info">
                    <strong>{artist.name}</strong>
                    <span className="admin__item-meta"> | {artist.genre}</span>
                  </div>
                  <button className="admin__delete-btn" onClick={() => handleDeleteArtist(artist._id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === "bookings" && (
          <div className="admin__panel">
            <h3 className="admin__panel-title">Booking Requests ({bookings.length})</h3>
            <div className="admin__list">
              {bookings.length === 0 && <p className="admin__empty">No booking requests yet.</p>}
              {bookings.map((booking) => (
                <div key={booking._id} className="admin__booking">
                  <div className="admin__booking-header">
                    <strong>{booking.name}</strong>
                    <span className={`admin__status admin__status_${booking.status}`}>
                      {booking.status}
                    </span>
                  </div>
                  <p className="admin__booking-detail">{booking.email} | {booking.phone}</p>
                  <p className="admin__booking-detail">
                    {booking.eventType} | {new Date(booking.date).toLocaleDateString()} | {booking.location}
                  </p>
                  {booking.message && <p className="admin__booking-message">{booking.message}</p>}
                  <div className="admin__booking-actions">
                    <button
                      className="admin__action-btn admin__action-btn_confirm"
                      onClick={() => handleUpdateBooking(booking._id, "confirmed")}
                      disabled={booking.status === "confirmed"}
                    >
                      Confirm
                    </button>
                    <button
                      className="admin__action-btn admin__action-btn_decline"
                      onClick={() => handleUpdateBooking(booking._id, "declined")}
                      disabled={booking.status === "declined"}
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;
