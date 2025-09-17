import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext.js"
import ProtectedRoute from "./components/ProtectedRoute.js"
import Layout from "./components/Layout.js"
import Welcome from "./pages/Welcome.js"
import Login from "./pages/Login.js"
import Register from "./pages/Register.js"
import Dashboard from "./pages/Dashboard.js"
import Users from "./pages/Users.js"
import Files from "./pages/Files.js"
import Requests from "./pages/Requests.js"
import UserDashboard from "./pages/UserDashboard.js"
import UserFiles from "./pages/UserFiles.js"

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="files" element={<Files />} />
            <Route path="requests" element={<Requests />} />
          </Route>
          <Route
            path="/user"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/user/dashboard" replace />} />
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="files" element={<UserFiles />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
