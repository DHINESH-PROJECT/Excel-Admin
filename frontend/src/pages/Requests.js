"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext.js"
import API from "../api/axios.js"
import { UserPlus, Check, X, User } from "lucide-react"

const Requests = () => {
  const { hasAnyRole } = useAuth()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState({})

  useEffect(() => {
    fetchPromotionRequests()
  }, [])

  const fetchPromotionRequests = async () => {
    try {
      const response = await API.get("/admin/promotion-requests")
      // Backend returns { requests: [...] } so we need to extract the requests array
      setRequests(Array.isArray(response.data.requests) ? response.data.requests : [])
    } catch (error) {
      console.error("Error fetching promotion requests:", error)
      setRequests([])
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (requestId) => {
    setActionLoading({ ...actionLoading, [requestId]: true })
    try {
      await API.post(`/admin/promotion-requests/approve/${requestId}`)
      fetchPromotionRequests() // Refresh the list
    } catch (error) {
      console.error("Error approving request:", error)
    } finally {
      setActionLoading({ ...actionLoading, [requestId]: false })
    }
  }

  const handleReject = async (requestId) => {
    setActionLoading({ ...actionLoading, [requestId]: true })
    try {
      await API.post(`/admin/promotion-requests/reject/${requestId}`)
      fetchPromotionRequests() // Refresh the list
    } catch (error) {
      console.error("Error rejecting request:", error)
    } finally {
      setActionLoading({ ...actionLoading, [requestId]: false })
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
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
          <UserPlus className="w-6 h-6 text-orange-500" />
          <h1 className="text-2xl font-bold text-gray-900">Admin Promotion Requests</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Pending Requests</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {Array.isArray(requests) && requests
            .filter((req) => req.status === "pending")
            .map((request) => (
              <div key={request._id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{request.user?.name || "Unknown User"}</h3>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                        <span>{request.user?.email}</span>
                        <span>•</span>
                        <span>Requested: {formatDate(request.requestDate)}</span>
                      </div>
                    </div>
                  </div>

                  {hasAnyRole(["superadmin"]) && (
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleApprove(request._id)}
                        disabled={actionLoading[request._id]}
                        className="btn-success flex items-center space-x-2 disabled:opacity-50"
                      >
                        <Check className="w-4 h-4" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => handleReject(request._id)}
                        disabled={actionLoading[request._id]}
                        className="btn-danger flex items-center space-x-2 disabled:opacity-50"
                      >
                        <X className="w-4 h-4" />
                        <span>Reject</span>
                      </button>
                    </div>
                  )}
                </div>

                {request.reason && (
                  <div className="mt-3 text-sm text-gray-600">
                    <p>
                      <strong>Reason:</strong> {request.reason}
                    </p>
                  </div>
                )}
              </div>
            ))}
        </div>

        {Array.isArray(requests) && requests.filter((req) => req.status === "pending").length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <UserPlus className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium">No pending admin requests</p>
            <p className="text-sm">All promotion requests have been processed</p>
          </div>
        )}
      </div>

      {/* Processed Requests Section */}
      {Array.isArray(requests) && requests.filter((req) => req.status !== "pending").length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Processed Requests</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {Array.isArray(requests) && requests
              .filter((req) => req.status !== "pending")
              .map((request) => (
                <div key={request._id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{request.user?.name || "Unknown User"}</h3>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                          <span>{request.user?.email}</span>
                          <span>•</span>
                          <span>Processed: {formatDate(request.processedDate)}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(request.status)}`}
                    >
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>

                  {request.reason && (
                    <div className="mt-3 text-sm text-gray-600">
                      <p>
                        <strong>Reason:</strong> {request.reason}
                      </p>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Requests
