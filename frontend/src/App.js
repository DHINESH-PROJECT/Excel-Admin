import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext.js"
import ProtectedRoute from "./components/ProtectedRoute.js"
import Layout from "./components/Layout.js"
import Login from "./pages/Login.js"
import Dashboard from "./pages/Dashboard.js"
import Users from "./pages/Users.js"
import Files from "./pages/Files.js"
import Requests from "./pages/Requests.js"

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="files" element={<Files />} />
            <Route path="requests" element={<Requests />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
