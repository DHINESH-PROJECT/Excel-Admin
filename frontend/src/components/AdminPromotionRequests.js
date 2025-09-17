"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext.js"
import API from "../api/axios.js"
import { UserPlus, Check, X, User } from "lucide-react"

const AdminPromotionRequests = () => {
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
      // Backend returns { requests: [...] }, so we need to access response.data.requests
      setRequests(response.data.requests || [])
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

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <UserPlus className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900">Admin Promotion Requests</h2>
        </div>
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      </div>
    )
  }

  // Ensure requests is an array before filtering
  const pendingRequests = Array.isArray(requests) ? requests.filter((req) => req.status === "pending") : []

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <UserPlus className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900">Admin Promotion Requests</h2>
        </div>
      </div>

      <div className="p-6">
        {pendingRequests.length > 0 ? (
          pendingRequests.map((request) => (
            <div key={request._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg mb-4 last:mb-0">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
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
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleApprove(request._id)}
                    disabled={actionLoading[request._id]}
                    className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded flex items-center space-x-1 disabled:opacity-50"
                  >
                    <Check className="w-3 h-3" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleReject(request._id)}
                    disabled={actionLoading[request._id]}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded flex items-center space-x-1 disabled:opacity-50"
                  >
                    <X className="w-3 h-3" />
                    <span>Reject</span>
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-500">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-lg font-medium">No pending admin requests</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPromotionRequests
