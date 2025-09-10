const multer = require("multer")
const path = require("path")
const FileUpload = require("../models/FileUpload")
const cloudinary = require("cloudinary").v2

// Configure Cloudinary (optional)
if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  })
}

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname))
  },
})

const fileFilter = (req, file, cb) => {
  // Accept Excel files and CSV
  const allowedTypes = [
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/csv",
  ]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Only Excel and CSV files are allowed"), false)
  }
}

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: fileFilter,
})

// Upload File
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" })
    }

    let fileUrl = `/uploads/${req.file.filename}`

    // Upload to Cloudinary if configured
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "raw",
        folder: "excel-analytics",
      })
      fileUrl = result.secure_url
    }

    // Save file info to database
    const fileUpload = new FileUpload({
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileUrl: fileUrl,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      uploadedBy: req.user._id,
      status: "pending",
    })

    await fileUpload.save()

    // Emit real-time update
    req.io.emit("fileUploaded", { fileId: fileUpload._id })

    res.status(201).json({
      message: "File uploaded successfully",
      file: fileUpload,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get Pending Files (Admin)
const getPendingFiles = async (req, res) => {
  try {
    const files = await FileUpload.find({ status: "pending" })
      .populate("uploadedBy", "name email")
      .sort({ uploadedAt: -1 })

    res.json({ files })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Approve File
const approveFile = async (req, res) => {
  try {
    const { fileId } = req.params

    const file = await FileUpload.findById(fileId)
    if (!file) {
      return res.status(404).json({ message: "File not found" })
    }

    if (file.status !== "pending") {
      return res.status(400).json({ message: "File has already been processed" })
    }

    file.status = "approved"
    file.processedAt = new Date()
    file.processedBy = req.user._id
    await file.save()

    // Emit real-time update
    req.io.emit("fileApproved", { fileId })

    res.json({ message: "File approved successfully", file })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Reject File
const rejectFile = async (req, res) => {
  try {
    const { fileId } = req.params
    const { reason } = req.body

    const file = await FileUpload.findById(fileId)
    if (!file) {
      return res.status(404).json({ message: "File not found" })
    }

    if (file.status !== "pending") {
      return res.status(400).json({ message: "File has already been processed" })
    }

    file.status = "rejected"
    file.processedAt = new Date()
    file.processedBy = req.user._id
    file.rejectionReason = reason || "No reason provided"
    await file.save()

    // Emit real-time update
    req.io.emit("fileRejected", { fileId })

    res.json({ message: "File rejected successfully", file })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

module.exports = {
  upload,
  uploadFile,
  getPendingFiles,
  approveFile,
  rejectFile,
}
