const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 200,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    default: "",
  },
  eventType: {
    type: String,
    required: true,
    maxlength: 200,
  },
  date: {
    type: Date,
    required: true,
  },
  location: {
    type: String,
    required: true,
    maxlength: 300,
  },
  message: {
    type: String,
    default: "",
    maxlength: 2000,
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "declined"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Booking", bookingSchema);
