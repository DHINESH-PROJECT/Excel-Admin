import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar.js"
import Header from "./Header.js"

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-64">
        <Header />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
