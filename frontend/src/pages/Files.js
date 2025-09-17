"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext.js"
import API from "../api/axios.js"
import { FileText, Check, X, Eye } from "lucide-react"

const Files = () => {
  const { hasAnyRole } = useAuth()
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState({})

  useEffect(() => {
    fetchPendingFiles()
  }, [])

  const fetchPendingFiles = async () => {
    try {
      const response = await API.get("/admin/files/pending")
      // Backend returns { files: [...] } so we need to extract the files array
      setFiles(Array.isArray(response.data.files) ? response.data.files : [])
    } catch (error) {
      console.error("Error fetching pending files:", error)
      setFiles([])
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (fileId) => {
    setActionLoading({ ...actionLoading, [fileId]: true })
    try {
      await API.post(`/admin/files/approve/${fileId}`)
      fetchPendingFiles() // Refresh the list
    } catch (error) {
      console.error("Error approving file:", error)
    } finally {
      setActionLoading({ ...actionLoading, [fileId]: false })
    }
  }

  const handleReject = async (fileId) => {
    setActionLoading({ ...actionLoading, [fileId]: true })
    try {
      await API.post(`/admin/files/reject/${fileId}`)
      fetchPendingFiles() // Refresh the list
    } catch (error) {
      console.error("Error rejecting file:", error)
    } finally {
      setActionLoading({ ...actionLoading, [fileId]: false })
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (filename) => {
    const extension = filename.split(".").pop().toLowerCase()
    if (extension === "xlsx" || extension === "xls") {
      return <FileText className="w-5 h-5 text-green-600" />
    }
    return <FileText className="w-5 h-5 text-blue-600" />
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="w-6 h-6 text-orange-500" />
          <h1 className="text-2xl font-bold text-gray-900">File Approval Queue</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Pending Approvals</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {Array.isArray(files) && files.map((file) => (
            <div key={file._id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getFileIcon(file.filename)}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{file.filename}</h3>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>Uploaded by: {file.uploadedBy?.name || "Unknown"}</span>
                      <span>•</span>
                      <span>{formatDate(file.uploadDate)}</span>
                      <span>•</span>
                      <span>{formatFileSize(file.fileSize)}</span>
                    </div>
                  </div>
                </div>

                {hasAnyRole(["admin", "superadmin"]) && (
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleApprove(file._id)}
                      disabled={actionLoading[file._id]}
                      className="btn-success flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleReject(file._id)}
                      disabled={actionLoading[file._id]}
                      className="btn-danger flex items-center space-x-2 disabled:opacity-50"
                    >
                      <X className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                    <button className="btn-secondary flex items-center space-x-2">
                      <Eye className="w-4 h-4" />
                      <span>Preview</span>
                    </button>
                  </div>
                )}
              </div>

              {file.description && (
                <div className="mt-3 text-sm text-gray-600">
                  <p>
                    <strong>Description:</strong> {file.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {Array.isArray(files) && files.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">No pending files</p>
            <p className="text-sm">All files have been processed</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Files
