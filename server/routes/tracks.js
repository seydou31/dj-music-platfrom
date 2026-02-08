const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const { getTracks, createTrack, deleteTrack, createCheckoutSession } = require("../controllers/tracks");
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
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    if (file.fieldname === "audio") {
      const audioTypes = /mp3|wav|ogg|flac|m4a|aac/;
      const ext = audioTypes.test(path.extname(file.originalname).toLowerCase());
      cb(null, ext);
    } else if (file.fieldname === "cover") {
      const imageTypes = /jpeg|jpg|png|webp/;
      const ext = imageTypes.test(path.extname(file.originalname).toLowerCase());
      cb(null, ext);
    } else {
      cb(null, false);
    }
  },
});

router.get("/", getTracks);
router.post(
  "/",
  auth,
  upload.fields([
    { name: "audio", maxCount: 1 },
    { name: "cover", maxCount: 1 },
  ]),
  createTrack
);
router.delete("/:id", auth, deleteTrack);
router.post("/:id/checkout", createCheckoutSession);

module.exports = router;
