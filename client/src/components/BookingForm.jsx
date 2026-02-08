import { useState } from "react";
import { createBooking } from "../utils/api";
import "../blocks/djservices.css";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    date: "",
    location: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    createBooking(formData)
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", eventType: "", date: "", location: "", message: "" });
      })
      .catch(() => {
        setStatus("error");
      });
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h3 className="booking-form__title">Book Me For Your Event</h3>

      <div className="booking-form__row">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="booking-form__input"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="booking-form__input"
        />
      </div>

      <div className="booking-form__row">
        <input
          type="tel"
          name="phone"
          placeholder="Phone (optional)"
          value={formData.phone}
          onChange={handleChange}
          className="booking-form__input"
        />
        <select
          name="eventType"
          value={formData.eventType}
          onChange={handleChange}
          required
          className="booking-form__input"
        >
          <option value="">Select Event Type</option>
          <option value="Wedding">Wedding</option>
          <option value="Corporate">Corporate Event</option>
          <option value="Birthday">Birthday Party</option>
          <option value="Club">Club Night</option>
          <option value="Festival">Festival</option>
          <option value="Private">Private Party</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="booking-form__row">
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          className="booking-form__input"
        />
        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={formData.location}
          onChange={handleChange}
          required
          className="booking-form__input"
        />
      </div>

      <textarea
        name="message"
        placeholder="Tell me about your event..."
        value={formData.message}
        onChange={handleChange}
        rows="4"
        className="booking-form__textarea"
      />

      <button
        type="submit"
        className="booking-form__submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send Booking Request"}
      </button>

      {status === "success" && (
        <p className="booking-form__message booking-form__message_success">
          Booking request sent! I'll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="booking-form__message booking-form__message_error">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

export default BookingForm;
