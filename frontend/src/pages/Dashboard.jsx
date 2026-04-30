import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { api } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/dashboard/stats');
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 text-gray-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'done':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">
            Overview of your tasks and projects
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 px-4 sm:px-0">
          {/* Total Tasks */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">
                Total Tasks
              </dt>
              <dd className="mt-1 text-3xl font-semibold text-gray-900">
                {stats?.totalTasks || 0}
              </dd>
            </div>
          </div>

          {/* To Do */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">To Do</dt>
              <dd className="mt-1 text-3xl font-semibold text-gray-900">
                {stats?.tasksByStatus?.todo || 0}
              </dd>
            </div>
          </div>

          {/* In Progress */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">
                In Progress
              </dt>
              <dd className="mt-1 text-3xl font-semibold text-gray-900">
                {stats?.tasksByStatus?.['in-progress'] || 0}
              </dd>
            </div>
          </div>

          {/* Done */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">Done</dt>
              <dd className="mt-1 text-3xl font-semibold text-gray-900">
                {stats?.tasksByStatus?.done || 0}
              </dd>
            </div>
          </div>
        </div>

        {/* Additional stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 px-4 sm:px-0 mt-5">
          {/* Overdue */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">Overdue</dt>
              <dd className="mt-1 text-3xl font-semibold text-red-600">
                {stats?.overdueTasks || 0}
              </dd>
              <p className="mt-2 text-xs text-gray-500">Tasks past due date</p>
            </div>
          </div>

          {/* Total Projects */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate">
                Total Projects
              </dt>
              <dd className="mt-1 text-3xl font-semibold text-gray-900">
                {stats?.totalProjects || 0}
              </dd>
              <p className="mt-2 text-xs text-gray-500">Active projects</p>
            </div>
          </div>

          {/* Priority breakdown */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <dt className="text-sm font-medium text-gray-500 truncate mb-2">
                By Priority
              </dt>
              <div className="flex gap-2">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                    'high'
                  )}`}
                >
                  High: {stats?.tasksByPriority?.high || 0}
                </span>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                    'medium'
                  )}`}
                >
                  Med: {stats?.tasksByPriority?.medium || 0}
                </span>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                    'low'
                  )}`}
                >
                  Low: {stats?.tasksByPriority?.low || 0}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div className="px-4 sm:px-0 mt-5">
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Quick Actions
              </h3>
            </div>
            <div className="border-t border-gray-200">
              <Link
                to="/projects"
                className="block px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <svg
                    className="h-6 w-6 text-primary-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                  <span className="ml-3 text-sm font-medium text-gray-900">
                    View All Projects
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent tasks */}
        <div className="px-4 sm:px-0 mt-5">
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Recent Tasks
              </h3>
            </div>
            <div className="border-t border-gray-200">
              {stats?.recentTasks?.length > 0 ? (
                stats.recentTasks.map((task) => (
                  <div
                    key={task._id}
                    className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {task.project?.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                            task.priority
                          )}`}
                        >
                          {task.priority}
                        </span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                            task.status
                          )}`}
                        >
                          {task.status === 'in-progress'
                            ? 'In Progress'
                            : task.status === 'todo'
                            ? 'To Do'
                            : 'Done'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-4 py-4 sm:px-6 text-sm text-gray-500">
                  No tasks yet. Create a project to get started!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
