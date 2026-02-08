const mongoose = require("mongoose");

const artistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 200,
  },
  bio: {
    type: String,
    default: "",
    maxlength: 2000,
  },
  image: {
    type: String,
    default: "",
  },
  genre: {
    type: String,
    default: "",
    maxlength: 100,
  },
  socialLinks: {
    instagram: { type: String, default: "" },
    twitter: { type: String, default: "" },
    spotify: { type: String, default: "" },
    soundcloud: { type: String, default: "" },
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

module.exports = mongoose.model("Artist", artistSchema);
