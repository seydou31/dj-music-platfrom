const router = require("express").Router();
const { login, getCurrentUser, createAdmin } = require("../controllers/users");
const auth = require("../middleware/auth");
const { validate, loginSchema } = require("../middleware/validation");

router.post("/login", validate(loginSchema), login);
router.get("/me", auth, getCurrentUser);
router.post("/register", auth, createAdmin);

module.exports = router;
