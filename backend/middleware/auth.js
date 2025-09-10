const jwt = require("jsonwebtoken")
const User = require("../models/User")
const config = require("../config")

// Check if user is authenticated
const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "")

    if (!token) {
      return res.status(401).json({ message: "No token provided, access denied" })
    }

    const decoded = jwt.verify(token, config.JWT_SECRET)
    const user = await User.findById(decoded.userId).select("-password")

    if (!user) {
      return res.status(401).json({ message: "Token is not valid" })
    }

    req.user = user
    next()
  } catch (error) {
    res.status(401).json({ message: "Token is not valid" })
  }
}

// Check if user is admin or superadmin
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." })
  }
  next()
}

// Check if user is superadmin
const isSuperAdmin = (req, res, next) => {
  if (req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Access denied. Super admin privileges required." })
  }
  next()
}

module.exports = {
  isAuthenticated,
  isAdmin,
  isSuperAdmin,
}
