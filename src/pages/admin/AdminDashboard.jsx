import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { projectService } from '../../services/projectService';

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalProjects: 0,
    featuredProjects: 0
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    const result = await authService.getCurrentUser();
    if (result.success) setUser(result.user);

    try {
      const result = await projectService.getAll();
      if (result.success && result.data) {
        const featured = result.data.filter(p => p.is_featured);
        setStats({
          totalProjects: result.data.length,
          featuredProjects: featured.length
        });
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const handleLogout = async () => {
    await authService.signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Total Projects</h3>
            <p className="text-4xl font-bold text-blue-600">{stats.totalProjects}</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Featured Projects</h3>
            <p className="text-4xl font-bold text-green-600">{stats.featuredProjects}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/admin/projects"
              className="block p-4 border-2 border-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg text-center"
            >
              <h3 className="font-semibold text-lg mb-2">Manage Projects</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View, edit, and delete projects
              </p>
            </Link>
            
            <Link
              to="/admin/projects/add"
              className="block p-4 border-2 border-green-600 hover:bg-green-50 dark:hover:bg-gray-700 rounded-lg text-center"
            >
              <h3 className="font-semibold text-lg mb-2">Add New Project</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Create a new project entry
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
