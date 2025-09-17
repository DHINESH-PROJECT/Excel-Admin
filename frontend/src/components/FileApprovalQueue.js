"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext.js"
import API from "../api/axios.js"
import { FileText, Check, X, Eye } from "lucide-react"

const FileApprovalQueue = () => {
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
      // Backend returns { files: [...] }, so we need to access response.data.files
      setFiles(response.data.files || [])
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

  const getFileIcon = (filename) => {
    const extension = filename.split(".").pop().toLowerCase()
    if (extension === "xlsx" || extension === "xls") {
      return <FileText className="w-5 h-5 text-green-600" />
    }
    return <FileText className="w-5 h-5 text-blue-600" />
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <FileText className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900">File Approval Queue</h2>
        </div>
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <FileText className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900">File Approval Queue</h2>
        </div>
      </div>

      <div className="p-6">
        {files.length > 0 ? (
          files.map((file) => (
            <div key={file._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                {getFileIcon(file.filename)}
                <div>
                  <h3 className="text-sm font-medium text-gray-900">{file.filename}</h3>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                    <span>Uploaded by: {file.uploadedBy?.name || "Unknown"}</span>
                    <span>•</span>
                    <span>{formatDate(file.uploadDate)}</span>
                  </div>
                </div>
              </div>

              {hasAnyRole(["admin", "superadmin"]) && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleApprove(file._id)}
                    disabled={actionLoading[file._id]}
                    className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded flex items-center space-x-1 disabled:opacity-50"
                  >
                    <Check className="w-3 h-3" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleReject(file._id)}
                    disabled={actionLoading[file._id]}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded flex items-center space-x-1 disabled:opacity-50"
                  >
                    <X className="w-3 h-3" />
                    <span>Reject</span>
                  </button>
                  <button className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white text-sm rounded flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">No pending files</p>
            <p className="text-sm">All files have been processed</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default FileApprovalQueue
