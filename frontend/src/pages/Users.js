"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext.js"
import API from "../api/axios.js"
import { UsersIcon, ChevronUp, ChevronDown, User, Crown, Shield } from "lucide-react"

const Users = () => {
  const { hasAnyRole } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState({})

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await API.get("/admin/users")
      // Backend returns { users: [...] } so we need to extract the users array
      setUsers(Array.isArray(response.data.users) ? response.data.users : [])
    } catch (error) {
      console.error("Error fetching users:", error)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  const handlePromote = async (userId) => {
    setActionLoading({ ...actionLoading, [userId]: true })
    try {
      await API.post(`/admin/promote/${userId}`)
      fetchUsers() // Refresh the list
    } catch (error) {
      console.error("Error promoting user:", error)
    } finally {
      setActionLoading({ ...actionLoading, [userId]: false })
    }
  }

  const handleDemote = async (userId) => {
    setActionLoading({ ...actionLoading, [userId]: true })
    try {
      await API.post(`/admin/demote/${userId}`)
      fetchUsers() // Refresh the list
    } catch (error) {
      console.error("Error demoting user:", error)
    } finally {
      setActionLoading({ ...actionLoading, [userId]: false })
    }
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case "superadmin":
        return <Crown className="w-4 h-4" />
      case "admin":
        return <Shield className="w-4 h-4" />
      default:
        return <User className="w-4 h-4" />
    }
  }

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "superadmin":
        return "bg-red-100 text-red-800"
      case "admin":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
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
          <UsersIcon className="w-6 h-6 text-orange-500" />
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">All Users</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {Array.isArray(users) && users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getRoleIcon(user.role)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                    {hasAnyRole(["admin", "superadmin"]) && user.role === "user" && (
                      <button
                        onClick={() => handlePromote(user._id)}
                        disabled={actionLoading[user._id]}
                        className="inline-flex items-center space-x-1 text-green-600 hover:text-green-700 disabled:opacity-50"
                      >
                        <ChevronUp className="w-4 h-4" />
                        <span>Promote</span>
                      </button>
                    )}
                    {hasAnyRole(["superadmin"]) && user.role === "admin" && (
                      <button
                        onClick={() => handleDemote(user._id)}
                        disabled={actionLoading[user._id]}
                        className="inline-flex items-center space-x-1 text-red-600 hover:text-red-700 disabled:opacity-50"
                      >
                        <ChevronDown className="w-4 h-4" />
                        <span>Demote</span>
                      </button>
                    )}
                    {user.role === "superadmin" && <span className="text-gray-400 text-xs">No actions</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {Array.isArray(users) && users.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <UsersIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No users found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Users
