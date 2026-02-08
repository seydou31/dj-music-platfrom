const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const { getEvents, createEvent, updateEvent, deleteEvent } = require("../controllers/events");
const auth = require("../middleware/auth");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const imageTypes = /jpeg|jpg|png|webp/;
    cb(null, imageTypes.test(path.extname(file.originalname).toLowerCase()));
  },
});

router.get("/", getEvents);
router.post("/", auth, upload.single("image"), createEvent);
router.put("/:id", auth, upload.single("image"), updateEvent);
router.delete("/:id", auth, deleteEvent);

module.exports = router;
