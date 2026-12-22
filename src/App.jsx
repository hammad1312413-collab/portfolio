import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { authService } from './services/authService'

// Public Pages
import Home from './pages/public/Home'
import ProjectDetail from './pages/public/ProjectDetail'

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProjects from './pages/admin/AdminProjects'
import AddProject from './pages/admin/AddProject'
import EditProject from './pages/admin/EditProject'

// Protected Route Component
function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  async function checkAuth() {
    const isAuth = await authService.isAuthenticated()
    setIsAuthenticated(isAuth)
    setLoading(false)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg">Loading...</div>
    </div>
  }

  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/projects" 
          element={
            <ProtectedRoute>
              <AdminProjects />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/projects/add" 
          element={
            <ProtectedRoute>
              <AddProject />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/projects/edit/:id" 
          element={
            <ProtectedRoute>
              <EditProject />
            </ProtectedRoute>
          } 
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
