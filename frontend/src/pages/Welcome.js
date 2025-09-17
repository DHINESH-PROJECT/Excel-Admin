"use client"

import { Link, Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext.js"
import { Crown, Users, FileText, Shield, ArrowRight, CheckCircle } from "lucide-react"

const Welcome = () => {
  const { user } = useAuth()

  if (user) {
    return <Navigate to="/admin/dashboard" replace />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100">
      {/* Header */}
      <header className="relative px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">DataViz Pro</h1>
          </div>
          <div className="space-x-4">
            <Link
              to="/login"
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 font-medium transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Excel Analytics
            <span className="text-orange-600"> Admin Dashboard</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Powerful admin dashboard for managing users, files, and analytics with role-based access control.
            Built for administrators who need comprehensive control over their Excel analytics platform.
          </p>
          <div className="space-x-4">
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-orange-600 text-white px-8 py-4 rounded-xl hover:bg-orange-700 font-semibold text-lg transition-colors"
            >
              <span>Start Managing</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-xl hover:bg-orange-50 font-semibold text-lg transition-colors"
            >
              <span>Sign In</span>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">User Management</h3>
            <p className="text-gray-600 mb-6">
              Comprehensive user management with role-based permissions. Promote, demote, and manage user access levels.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Role-based access control</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>User promotion/demotion</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Activity monitoring</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">File Management</h3>
            <p className="text-gray-600 mb-6">
              Handle Excel and CSV file uploads with approval workflows. Track file status and manage processing queues.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>File approval workflows</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Upload tracking</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Processing status</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Admin Controls</h3>
            <p className="text-gray-600 mb-6">
              Advanced administrative features for superadmins. Handle promotion requests and system-wide settings.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Admin promotion requests</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>System statistics</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Real-time dashboard</span>
              </li>
            </ul>
          </div>
        </div>

        {/* User Roles Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">User Roles & Access Levels</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Regular User</h4>
              <p className="text-gray-600 text-sm">
                Basic dashboard access, file upload capabilities, and personal analytics viewing.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Admin</h4>
              <p className="text-gray-600 text-sm">
                User management, file approval workflows, and system monitoring capabilities.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">SuperAdmin</h4>
              <p className="text-gray-600 text-sm">
                Full system access, admin promotion control, and complete platform management.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Create your admin account and start managing your Excel analytics platform with powerful tools and insights.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 bg-white text-orange-600 px-8 py-4 rounded-xl hover:bg-gray-50 font-semibold text-lg transition-colors"
          >
            <span>Create Admin Account</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </main>
    </div>
  )
}

export default Welcome