const express = require("express")
const { upload, uploadFile } = require("../controllers/fileController")
const { isAuthenticated } = require("../middleware/auth")

const router = express.Router()

// @route   POST /api/upload
// @desc    Upload file
// @access  Private
router.post("/upload", isAuthenticated, upload.single("file"), uploadFile)

module.exports = router
