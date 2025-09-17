const express = require("express")
const { 
  upload, 
  uploadFile, 
  getUserFiles, 
  getUserStats, 
  getRecentFiles, 
  deleteFile,
  downloadFile 
} = require("../controllers/fileController")
const { isAuthenticated } = require("../middleware/auth")

const router = express.Router()

// @route   POST /api/files/upload
// @desc    Upload file
// @access  Private
router.post("/upload", isAuthenticated, upload.single("file"), uploadFile)

// @route   GET /api/files/user
// @desc    Get user's files
// @access  Private
router.get("/user", isAuthenticated, getUserFiles)

// @route   GET /api/files/user/stats
// @desc    Get user's file statistics
// @access  Private
router.get("/user/stats", isAuthenticated, getUserStats)

// @route   GET /api/files/user/recent
// @desc    Get user's recent files
// @access  Private
router.get("/user/recent", isAuthenticated, getRecentFiles)

// @route   DELETE /api/files/:id
// @desc    Delete user's file
// @access  Private
router.delete("/:id", isAuthenticated, deleteFile)

// @route   GET /api/files/download/:id
// @desc    Download file
// @access  Private
router.get("/download/:id", isAuthenticated, downloadFile)

module.exports = router
