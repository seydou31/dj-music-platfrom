const Event = require("../models/event");
const { NotFoundError } = require("../utils/customErrors");
const path = require("path");
const fs = require("fs");

const getEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
};

const createEvent = async (req, res, next) => {
  try {
    const { title, description, date, time, venue, location, ticketLink, featured } = req.body;
    const image = req.file?.filename || "";

    const event = await Event.create({
      title,
      description,
      date,
      time,
      venue,
      location,
      image,
      ticketLink,
      featured: featured === "true",
    });
    res.status(201).json(event);
  } catch (err) {
    next(err);
  }
};

const updateEvent = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.file) {
      updates.image = req.file.filename;
    }
    if (updates.featured !== undefined) {
      updates.featured = updates.featured === "true";
    }

    const event = await Event.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!event) {
      return next(new NotFoundError("Event not found"));
    }
    res.json(event);
  } catch (err) {
    next(err);
  }
};

const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return next(new NotFoundError("Event not found"));
    }
    if (event.image) {
      const imgPath = path.join(__dirname, "..", "uploads", event.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    res.json({ message: "Event deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getEvents, createEvent, updateEvent, deleteEvent };
