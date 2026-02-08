const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const { MONGODB_URI } = require("./config");
const User = require("../models/user");
const Track = require("../models/track");
const Event = require("../models/event");
const Artist = require("../models/artist");

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  // Create admin user
  const existingAdmin = await User.findOne({ email: "admin@djplatform.com" });
  if (!existingAdmin) {
    const hash = await bcrypt.hash("admin123", 10);
    await User.create({ name: "DJ Admin", email: "admin@djplatform.com", password: hash });
    console.log("Admin user created (email: admin@djplatform.com, password: admin123)");
  } else {
    console.log("Admin user already exists");
  }

  // Seed sample tracks
  if ((await Track.countDocuments()) === 0) {
    await Track.insertMany([
      { title: "Midnight Groove", artist: "DJ You", genre: "House", price: 2.99, audioFile: "", coverImage: "", duration: "3:45", featured: true },
      { title: "Bass Drop", artist: "DJ You", genre: "EDM", price: 1.99, audioFile: "", coverImage: "", duration: "4:20", featured: false },
      { title: "Summer Vibes", artist: "DJ You", genre: "Tropical House", price: 3.49, audioFile: "", coverImage: "", duration: "5:10", featured: true },
    ]);
    console.log("Sample tracks seeded");
  }

  // Seed sample events
  if ((await Event.countDocuments()) === 0) {
    await Event.insertMany([
      { title: "Friday Night Live", description: "An unforgettable night of music and energy", date: new Date("2026-03-15"), time: "9:00 PM", venue: "Club Neon", location: "Downtown LA", ticketLink: "", featured: true },
      { title: "Rooftop Sessions", description: "Sunset vibes with the best beats", date: new Date("2026-04-20"), time: "6:00 PM", venue: "Sky Lounge", location: "Miami Beach", ticketLink: "", featured: false },
    ]);
    console.log("Sample events seeded");
  }

  // Seed sample artists
  if ((await Artist.countDocuments()) === 0) {
    await Artist.insertMany([
      { name: "MC Flow", bio: "Rising hip-hop artist with electrifying stage presence", genre: "Hip-Hop", socialLinks: { instagram: "", spotify: "" }, featured: true },
      { name: "Luna Beats", bio: "Electronic producer known for ethereal soundscapes", genre: "Electronic", socialLinks: { soundcloud: "", spotify: "" }, featured: true },
    ]);
    console.log("Sample artists seeded");
  }

  await mongoose.disconnect();
  console.log("Seed complete!");
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
