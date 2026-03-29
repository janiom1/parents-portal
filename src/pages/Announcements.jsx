import React, { useState } from 'react';
import Notification from '../components/Notification';

/**
 * Announcements Page Component
 * Displays school announcements, news, and important notifications
 */
const Announcements = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [notification, setNotification] = useState(null);

  // Announcements data
  const announcementsData = [
    {
      id: 1,
      badge: 'important',
      icon: 'fas fa-exclamation-circle',
      title: 'Parent-Teacher Meeting Scheduled',
      description: 'Annual parent-teacher meeting will be held on March 15, 2026. Please confirm your attendance via the school portal.',
      time: 'Posted 2 days ago',
      category: 'important',
      isRead: false,
    },
    {
      id: 2,
      badge: 'info',
      icon: 'fas fa-calendar',
      title: 'Annual Sports Day - March 20, 2026',
      description: 'Join us for the annual sports day celebration. Events include track and field, team sports, and cultural performances. Parents are invited to attend.',
      time: 'Posted 5 days ago',
      category: 'events',
      isRead: false,
    },
    {
      id: 3,
      badge: 'success',
      icon: 'fas fa-trophy',
      title: 'Science Fair Winners Announced',
      description: 'Congratulations to all participants of the Science Fair 2026! Winners will receive their prizes during the assembly on Friday.',
      time: 'Posted 1 week ago',
      category: 'events',
      isRead: true,
    },
    {
      id: 4,
      badge: 'important',
      icon: 'fas fa-calendar-times',
      title: 'School Holiday - March 8, 2026',
      description: 'School will remain closed on March 8 in observance of International Women\'s Day. Classes will resume on March 9.',
      time: 'Posted 1 week ago',
      category: 'holidays',
      isRead: true,
    },
    {
      id: 5,
      badge: 'info',
      icon: 'fas fa-book',
      title: 'Library Week - Book Fair Coming Soon',
      description: 'Library week starts March 1st! Book fair with special discounts. Students can purchase books and participate in reading challenges.',
      time: 'Posted 2 weeks ago',
      category: 'events',
      isRead: true,
    },
  ];

  const [announcements, setAnnouncements] = useState(announcementsData);

  // Filter announcements based on active filter
  const getFilteredAnnouncements = () => {
    if (activeFilter === 'all') return announcements;
    return announcements.filter((ann) => ann.category === activeFilter);
  };

  // Mark announcement as read
  const handleMarkAsRead = (announcementId) => {
    setAnnouncements((prev) =>
      prev.map((ann) => (ann.id === announcementId ? { ...ann, isRead: true } : ann))
    );
    setNotification({ message: 'Marked as read!', type: 'success' });
  };

  return (
    <div className="content-wrapper">
      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '28px' }}>
        <div>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <i className="fas fa-bullhorn"></i>
            <span>Announcements</span>
          </h1>
          <p style={{ fontSize: '14px', marginTop: '8px' }}>Stay updated with school news and important notifications</p>
        </div>
      </div>

      {/* Filter Options */}
      <div className="filter-tabs" style={{ marginBottom: '28px' }}>
        <button
          className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-tab ${activeFilter === 'important' ? 'active' : ''}`}
          onClick={() => setActiveFilter('important')}
        >
          Important
        </button>
        <button
          className={`filter-tab ${activeFilter === 'events' ? 'active' : ''}`}
          onClick={() => setActiveFilter('events')}
        >
          Events
        </button>
        <button
          className={`filter-tab ${activeFilter === 'holidays' ? 'active' : ''}`}
          onClick={() => setActiveFilter('holidays')}
        >
          Holidays
        </button>
      </div>

      {/* Announcements List */}
      <div className="page-card">
        <div className="card-body" style={{ padding: '20px' }}>
          {getFilteredAnnouncements().map((announcement) => (
            <div className="announcement-item" key={announcement.id}>
              <div className={`announcement-badge ${announcement.badge}`}>
                <i className={announcement.icon}></i>
              </div>
              <div className="announcement-content">
                <h4 style={{ marginBottom: '10px' }}>{announcement.title}</h4>
                <p style={{ lineHeight: '1.6', marginBottom: '14px' }}>{announcement.description}</p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '14px',
                    gap: '16px',
                    flexWrap: 'wrap'
                  }}
                >
                  <span className="time">{announcement.time}</span>
                  {!announcement.isRead && (
                    <button
                      className="btn-secondary"
                      style={{ 
                        padding: '9px 18px', 
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                      onClick={() => handleMarkAsRead(announcement.id)}
                    >
                      <i className="fas fa-check"></i>
                      <span>Mark as Read</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
