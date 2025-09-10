const express = require("express")
const {
  getAllUsers,
  promoteUser,
  demoteUser,
  getDashboardStats,
  getPendingPromotionRequests,
  approvePromotionRequest,
} = require("../controllers/adminController")
const { getPendingFiles, approveFile, rejectFile } = require("../controllers/fileController")
const { isAuthenticated, isAdmin, isSuperAdmin } = require("../middleware/auth")

const router = express.Router()

// User Management Routes
router.get("/users", isAuthenticated, isAdmin, getAllUsers)
router.post("/promote/:userId", isAuthenticated, isSuperAdmin, promoteUser)
router.post("/demote/:userId", isAuthenticated, isSuperAdmin, demoteUser)

// File Management Routes
router.get("/files/pending", isAuthenticated, isAdmin, getPendingFiles)
router.post("/files/approve/:fileId", isAuthenticated, isAdmin, approveFile)
router.post("/files/reject/:fileId", isAuthenticated, isAdmin, rejectFile)

// Dashboard Stats
router.get("/dashboard-stats", isAuthenticated, isAdmin, getDashboardStats)

// Promotion Requests
router.get("/promotion-requests", isAuthenticated, isAdmin, getPendingPromotionRequests)
router.post("/promotion-requests/approve/:requestId", isAuthenticated, isSuperAdmin, approvePromotionRequest)

module.exports = router
