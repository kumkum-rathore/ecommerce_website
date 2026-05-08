const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  registerUser,
  loginUser,
  getProfile
} = require("../controllers/authController");

const router = express.Router();

// register
router.post("/register", registerUser);

// login
router.post("/login", loginUser);

router.get("/profile", protect, getProfile);

module.exports = router;