import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, FolderOpen, Building2, 
  FolderClosed, Settings, CreditCard, LogOut, Menu,
  Sun, Moon, ChevronDown, User
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { projectAPI, organizationAPI } from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [stats, setStats] = useState({
    personalProjects: 0,
    organizationProjects: 0,
    totalOrganizations: 0,
    totalCollaborators: 0,
  });

  // Data untuk charts (contoh - nanti diganti dengan data real dari API)
  const deadlineData = [
    { name: 'On Time', value: 45, color: '#10b981' },
    { name: 'Delayed', value: 30, color: '#ef4444' },
    { name: 'Upcoming', value: 25, color: '#f59e0b' },
  ];

  const projectDetailsData = [
    { name: 'Jan', projects: 4 },
    { name: 'Feb', projects: 7 },
    { name: 'Mar', projects: 5 },
    { name: 'Apr', projects: 9 },
    { name: 'May', projects: 6 },
    { name: 'Jun', projects: 8 },
  ];

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = async () => {
    try {
      const [projects, organizations] = await Promise.all([
        projectAPI.getAll(),
        organizationAPI.getAll(),
      ]);

      const personalProjects = projects.data.filter(p => !p.organizationId);
      const orgProjects = projects.data.filter(p => p.organizationId);

      setStats({
        personalProjects: personalProjects.length,
        organizationProjects: orgProjects.length,
        totalOrganizations: organizations.data.length,
        totalCollaborators: 0, // Update sesuai data real
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FileText, label: 'Content Builder', path: '/content-builder' },
    { icon: FolderOpen, label: 'Content Management', path: '/content-management' },
    { icon: Building2, label: 'Organization', path: '/organization' },
    { icon: FolderClosed, label: 'Project', path: '/project' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: CreditCard, label: 'Plan and Billing', path: '/billing' },
  ];

  return (
    <div className={`dashboard-layout ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`nav-item ${index === 0 ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <button className="nav-item logout" onClick={handleLogout}>
          <LogOut size={20} />
          {sidebarOpen && <span>Log Out</span>}
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="dashboard-header">
          <div className="breadcrumb">
            <span className="breadcrumb-item">Pages</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Dashboard</span>
          </div>

          <div className="header-actions">
            <button className="filter-btn">
              Filter Data <ChevronDown size={16} />
            </button>

            <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="icon-btn">
              <Settings size={20} />
              <span className="label">Quick Access</span>
            </button>

            <div className="user-menu">
              <button 
                className="user-btn"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <User size={20} />
                <div className="user-info">
                  <span className="welcome">Welcome back</span>
                  <span className="username">{user?.name || 'Afrizal Septian'}</span>
                </div>
              </button>

              {showUserMenu && (
                <div className="user-dropdown">
                  <button onClick={() => navigate('/billing')}>
                    <CreditCard size={16} /> Plan and Billing
                  </button>
                  <button onClick={() => navigate('/settings')}>
                    <Settings size={16} /> Settings
                  </button>
                  <button onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <h1 className="page-title">Dashboard</h1>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Personal Project</h3>
            <p className="stat-value">{stats.personalProjects}</p>
          </div>
          <div className="stat-card">
            <h3>Total Organization Projects</h3>
            <p className="stat-value">{stats.organizationProjects}</p>
          </div>
          <div className="stat-card">
            <h3>Total Organization</h3>
            <p className="stat-value">{stats.totalOrganizations}</p>
          </div>
          <div className="stat-card">
            <h3>Total Collaborator</h3>
            <p className="stat-value">{stats.totalCollaborators}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="charts-grid">
          <div className="chart-card">
            <h3>Pie Chart (Deadlines)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deadlineData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {deadlineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card chart-wide">
            <h3>Bar Chart (Projects Details)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectDetailsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="projects" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Sections */}
        <div className="bottom-grid">
          <div className="activity-card">
            <h3>Recently Activity</h3>
            <div className="activity-placeholder">
              <p>No recent activities</p>
            </div>
          </div>

          <div className="organization-card">
            <h3>List Organization</h3>
            <div className="organization-placeholder">
              <p>No organizations yet</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;