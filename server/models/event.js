const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxlength: 200,
  },
  description: {
    type: String,
    default: "",
    maxlength: 2000,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    default: "",
  },
  venue: {
    type: String,
    required: true,
    maxlength: 200,
  },
  location: {
    type: String,
    default: "",
    maxlength: 300,
  },
  image: {
    type: String,
    default: "",
  },
  ticketLink: {
    type: String,
    default: "",
  },
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Event", eventSchema);
