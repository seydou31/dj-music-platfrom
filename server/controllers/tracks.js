const Track = require("../models/track");
const { NotFoundError } = require("../utils/customErrors");
const { STRIPE_SECRET_KEY, CLIENT_URL } = require("../utils/config");
const stripe = require("stripe")(STRIPE_SECRET_KEY);
const path = require("path");
const fs = require("fs");

const getTracks = async (req, res, next) => {
  try {
    const tracks = await Track.find().sort({ createdAt: -1 });
    res.json(tracks);
  } catch (err) {
    next(err);
  }
};

const createTrack = async (req, res, next) => {
  try {
    const { title, artist, genre, price, duration, featured } = req.body;
    const audioFile = req.files?.audio?.[0]?.filename || "";
    const coverImage = req.files?.cover?.[0]?.filename || "";

    const track = await Track.create({
      title,
      artist,
      genre,
      price: Number(price),
      audioFile,
      coverImage,
      duration,
      featured: featured === "true",
    });
    res.status(201).json(track);
  } catch (err) {
    next(err);
  }
};

const deleteTrack = async (req, res, next) => {
  try {
    const track = await Track.findByIdAndDelete(req.params.id);
    if (!track) {
      return next(new NotFoundError("Track not found"));
    }
    // Clean up files
    const uploadsDir = path.join(__dirname, "..", "uploads");
    if (track.audioFile) {
      const audioPath = path.join(uploadsDir, track.audioFile);
      if (fs.existsSync(audioPath)) fs.unlinkSync(audioPath);
    }
    if (track.coverImage) {
      const coverPath = path.join(uploadsDir, track.coverImage);
      if (fs.existsSync(coverPath)) fs.unlinkSync(coverPath);
    }
    res.json({ message: "Track deleted" });
  } catch (err) {
    next(err);
  }
};

const createCheckoutSession = async (req, res, next) => {
  try {
    const track = await Track.findById(req.params.id);
    if (!track) {
      return next(new NotFoundError("Track not found"));
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: track.title,
              description: `${track.artist} - ${track.genre || "Music"}`,
            },
            unit_amount: Math.round(track.price * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${CLIENT_URL}/checkout/success?track=${track._id}`,
      cancel_url: `${CLIENT_URL}/music`,
      metadata: {
        trackId: track._id.toString(),
      },
    });

    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTracks, createTrack, deleteTrack, createCheckoutSession };
