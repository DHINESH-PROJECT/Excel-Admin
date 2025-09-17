"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext.js"
import StatCard from "../components/StatCard.js"
import FileApprovalQueue from "../components/FileApprovalQueue.js"
import AdminPromotionRequests from "../components/AdminPromotionRequests.js"
import UserManagement from "../components/UserManagement.js"
import API from "../api/axios.js"
import { Users, Clock, FileText, UserPlus } from "lucide-react"

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingApprovals: 0,
    filesProcessed: 0,
    adminRequests: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await API.get("/admin/dashboard-stats")
      setStats(response.data)
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
      // Fallback to default values on error
      setStats({
        totalUsers: 0,
        pendingApprovals: 0,
        filesProcessed: 0,
        adminRequests: 0
      })
    } finally {
      setLoading(false)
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={stats.totalUsers} icon={Users} color="orange" />
        <StatCard title="Pending Approvals" value={stats.pendingApprovals} icon={Clock} color="yellow" />
        <StatCard title="Files Processed" value={stats.filesProcessed} icon={FileText} color="green" />
        <StatCard title="Admin Requests" value={stats.adminRequests} icon={UserPlus} color="blue" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* File Approval Queue */}
        <FileApprovalQueue />
        
        {/* Admin Promotion Requests */}
        <AdminPromotionRequests />
      </div>

      {/* User Management - Full Width */}
      <UserManagement />
    </div>
  )
}

export default Dashboard
