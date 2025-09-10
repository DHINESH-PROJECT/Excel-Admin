const User = require("../models/User")
const FileUpload = require("../models/FileUpload")
const PromotionRequest = require("../models/PromotionRequest")

// Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 })
    res.json({ users })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Promote User to Admin
const promoteUser = async (req, res) => {
  try {
    const { userId } = req.params

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.role === "admin") {
      return res.status(400).json({ message: "User is already an admin" })
    }

    user.role = "admin"
    await user.save()

    // Emit real-time update
    req.io.emit("userPromoted", { userId, role: "admin" })

    res.json({ message: "User promoted to admin successfully", user })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Demote Admin to User
const demoteUser = async (req, res) => {
  try {
    const { userId } = req.params

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.role === "user") {
      return res.status(400).json({ message: "User is already a regular user" })
    }

    if (user.role === "superadmin") {
      return res.status(403).json({ message: "Cannot demote super admin" })
    }

    user.role = "user"
    await user.save()

    // Emit real-time update
    req.io.emit("userDemoted", { userId, role: "user" })

    res.json({ message: "Admin demoted to user successfully", user })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get Dashboard Stats
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const pendingApprovals = await FileUpload.countDocuments({ status: "pending" })
    const filesProcessed = await FileUpload.countDocuments({ status: "approved" })
    const adminRequests = await PromotionRequest.countDocuments({ status: "pending" })

    res.json({
      totalUsers,
      pendingApprovals,
      filesProcessed,
      adminRequests,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get Pending Promotion Requests
const getPendingPromotionRequests = async (req, res) => {
  try {
    const requests = await PromotionRequest.find({ status: "pending" })
      .populate("userId", "name email")
      .sort({ createdAt: -1 })

    res.json({ requests })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Approve Promotion Request
const approvePromotionRequest = async (req, res) => {
  try {
    const { requestId } = req.params

    const request = await PromotionRequest.findById(requestId).populate("userId")
    if (!request) {
      return res.status(404).json({ message: "Promotion request not found" })
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: "Request has already been processed" })
    }

    // Update request status
    request.status = "approved"
    request.processedAt = new Date()
    request.processedBy = req.user._id
    await request.save()

    // Promote user
    const user = await User.findById(request.userId._id)
    user.role = "admin"
    await user.save()

    // Emit real-time update
    req.io.emit("promotionRequestApproved", { requestId, userId: user._id })

    res.json({ message: "Promotion request approved successfully", request })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

module.exports = {
  getAllUsers,
  promoteUser,
  demoteUser,
  getDashboardStats,
  getPendingPromotionRequests,
  approvePromotionRequest,
}
