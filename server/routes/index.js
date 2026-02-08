const router = require("express").Router();

router.use("/auth", require("./users"));
router.use("/tracks", require("./tracks"));
router.use("/events", require("./events"));
router.use("/artists", require("./artists"));
router.use("/bookings", require("./bookings"));

module.exports = router;
