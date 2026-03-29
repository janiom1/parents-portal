import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Homework from './pages/Homework';
import ChildOverview from './pages/ChildOverview';
import Exams from './pages/Exams';
import LearningProgress from './pages/LearningProgress';
import Announcements from './pages/Announcements';
import ParentsMeeting from './pages/ParentsMeeting';
import TimeTable from './pages/TimeTable';

/**
 * Main App Component
 * Handles routing, sidebar state, and layout structure
 */
function App() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Toggle mobile sidebar
  const handleMenuToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  // Close mobile sidebar
  const handleCloseSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  // Handle logout
  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to logout?');
    if (confirmed) {
      alert('Logging out...');
      // In a real app, clear session and redirect to login
      window.location.href = '/login.html';
    }
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (window.innerWidth <= 768 && isMobileSidebarOpen) {
        const sidebar = document.querySelector('.sidebar');
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        
        if (
          sidebar &&
          !sidebar.contains(e.target) &&
          menuToggle &&
          !menuToggle.contains(e.target)
        ) {
          setIsMobileSidebarOpen(false);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileSidebarOpen]);

  return (
    <Router>
      <div className="app">
        {/* Sidebar Navigation */}
        <Sidebar
          onLogout={handleLogout}
          isMobileSidebarOpen={isMobileSidebarOpen}
          onClose={handleCloseSidebar}
        />

        {/* Main Content Area */}
        <main className="main-content">
          {/* Top Header Bar */}
          <Header onMenuToggle={handleMenuToggle} />

          {/* Page Routes */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/child-overview" element={<ChildOverview />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/timetable" element={<TimeTable />} />
            <Route path="/homework" element={<Homework />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/learning-progress" element={<LearningProgress />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/parents-meeting" element={<ParentsMeeting />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
