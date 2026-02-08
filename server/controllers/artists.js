const Artist = require("../models/artist");
const { NotFoundError } = require("../utils/customErrors");
const path = require("path");
const fs = require("fs");

const getArtists = async (req, res, next) => {
  try {
    const artists = await Artist.find().sort({ createdAt: -1 });
    res.json(artists);
  } catch (err) {
    next(err);
  }
};

const createArtist = async (req, res, next) => {
  try {
    const { name, bio, genre, instagram, twitter, spotify, soundcloud, featured } = req.body;
    const image = req.file?.filename || "";

    const artist = await Artist.create({
      name,
      bio,
      image,
      genre,
      socialLinks: { instagram, twitter, spotify, soundcloud },
      featured: featured === "true",
    });
    res.status(201).json(artist);
  } catch (err) {
    next(err);
  }
};

const updateArtist = async (req, res, next) => {
  try {
    const { name, bio, genre, instagram, twitter, spotify, soundcloud, featured } = req.body;
    const updates = { name, bio, genre, featured: featured === "true" };
    updates.socialLinks = { instagram, twitter, spotify, soundcloud };
    if (req.file) {
      updates.image = req.file.filename;
    }

    const artist = await Artist.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!artist) {
      return next(new NotFoundError("Artist not found"));
    }
    res.json(artist);
  } catch (err) {
    next(err);
  }
};

const deleteArtist = async (req, res, next) => {
  try {
    const artist = await Artist.findByIdAndDelete(req.params.id);
    if (!artist) {
      return next(new NotFoundError("Artist not found"));
    }
    if (artist.image) {
      const imgPath = path.join(__dirname, "..", "uploads", artist.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    res.json({ message: "Artist deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getArtists, createArtist, updateArtist, deleteArtist };
