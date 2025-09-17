"use client"
import { NavLink, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext.js"
import { LayoutDashboard, Users, FileText, UserPlus, Crown, User, Upload } from "lucide-react"

const Sidebar = () => {
  const { user, hasAnyRole } = useAuth()
  const location = useLocation()
  
  // Determine if we're in user or admin area
  const isUserArea = location.pathname.startsWith('/user')
  const basePath = isUserArea ? '/user' : '/admin'

  const userNavigation = [
    {
      name: "Dashboard",
      href: "/user/dashboard",
      icon: LayoutDashboard,
      roles: ["user"],
    },
    {
      name: "My Files",
      href: "/user/files",
      icon: FileText,
      roles: ["user"],
    },
  ]

  const adminNavigation = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "superadmin"],
    },
    {
      name: "File Approvals",
      href: "/admin/files",
      icon: FileText,
      roles: ["admin", "superadmin"],
    },
    {
      name: "User Management",
      href: "/admin/users",
      icon: Users,
      roles: ["admin", "superadmin"],
    },
    {
      name: "Admin Requests",
      href: "/admin/requests",
      icon: UserPlus,
      roles: ["superadmin"],
    },
  ]

  const navigation = isUserArea ? userNavigation : adminNavigation
  const panelTitle = isUserArea ? "User Portal" : "Admin Panel"

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="flex flex-col h-full">
        <div className="flex items-center px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 ${isUserArea ? 'bg-blue-500' : 'bg-orange-500'} rounded-xl flex items-center justify-center`}>
              {isUserArea ? (
                <FileText className="w-6 h-6 text-white" />
              ) : (
                <Crown className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Excel Admin</h2>
              <p className="text-xs text-gray-500">{panelTitle}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            if (!hasAnyRole(item.roles)) return null

            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="px-4 py-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
