const Booking = require("../models/booking");
const { NotFoundError } = require("../utils/customErrors");

const getBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    next(err);
  }
};

const createBooking = async (req, res, next) => {
  try {
    const { name, email, phone, eventType, date, location, message } = req.body;
    const booking = await Booking.create({
      name,
      email,
      phone,
      eventType,
      date,
      location,
      message,
    });
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!booking) {
      return next(new NotFoundError("Booking not found"));
    }
    res.json(booking);
  } catch (err) {
    next(err);
  }
};

module.exports = { getBookings, createBooking, updateBookingStatus };
