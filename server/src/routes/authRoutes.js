const express = require("express");
const router = express.Router();

const { registerUser, loginUser ,getProfile} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Register Route
router.post("/register", registerUser);

// Login Route
router.post("/login", loginUser);

// Get User Profile Route
router.get("/profile",protect , getProfile);

module.exports = router;