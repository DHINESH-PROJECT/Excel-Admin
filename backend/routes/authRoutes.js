const express = require("express")
const { register, login, getMe } = require("../controllers/authController")
const { isAuthenticated } = require("../middleware/auth")

const router = express.Router()

// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
router.post("/register", register)

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post("/login", login)

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get("/me", isAuthenticated, getMe)

module.exports = router
