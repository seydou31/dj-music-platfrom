const mongoose = require("mongoose");

const trackSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxlength: 200,
  },
  artist: {
    type: String,
    required: true,
    maxlength: 200,
  },
  genre: {
    type: String,
    default: "",
    maxlength: 100,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  audioFile: {
    type: String,
    default: "",
  },
  coverImage: {
    type: String,
    default: "",
  },
  duration: {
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

module.exports = mongoose.model("Track", trackSchema);
