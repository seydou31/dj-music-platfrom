const router = require("express").Router();
const { getBookings, createBooking, updateBookingStatus } = require("../controllers/bookings");
const auth = require("../middleware/auth");
const { validate, bookingSchema } = require("../middleware/validation");

router.get("/", auth, getBookings);
router.post("/", validate(bookingSchema), createBooking);
router.patch("/:id", auth, updateBookingStatus);

module.exports = router;
