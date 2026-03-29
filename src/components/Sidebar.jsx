import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Sidebar Component
 * Responsive navigation sidebar with menu items and logout functionality
 */
const Sidebar = ({ onLogout, isMobileOpen, onClose }) => {
  const location = useLocation();

  // Menu items configuration
  const menuItems = [
    { path: '/', icon: 'fas fa-home', label: 'Dashboard' },
    { path: '/announcements', icon: 'fas fa-bullhorn', label: 'Announcements' },
    { path: '/child-overview', icon: 'fas fa-user-graduate', label: 'Child Overview' },
    { path: '/attendance', icon: 'fas fa-calendar-check', label: 'Attendance' },
    { path: '/timetable', icon: 'fas fa-table', label: 'Time Table' },
    { path: '/homework', icon: 'fas fa-book', label: 'Homework & Tasks' },
    { path: '/exams', icon: 'fas fa-file-alt', label: 'Exams & Results' },
    { path: '/learning-progress', icon: 'fas fa-chart-line', label: 'Learning Progress' },
    { path: '/parents-meeting', icon: 'fas fa-users', label: 'Parents Meeting' },
  ];

  return (
    <aside className={`sidebar ${isMobileOpen ? 'active' : ''}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          <i className="fas fa-graduation-cap"></i>
          <span>Parents Portal</span>
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={onClose}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Sidebar Footer with Logout */}
      <div className="sidebar-footer">
        <button className="menu-item logout" onClick={onLogout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
