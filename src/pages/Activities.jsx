import React from 'react';
import StatCard from '../components/StatCard';

/**
 * Activities & Rewards Page Component
 * Displays student achievements, badges, and extracurricular activities
 */
const Activities = () => {
  // Rewards statistics
  const rewardsStats = {
    xp: 680,
    level: 12,
    badgesEarned: 24,
    achievements: 8,
    streak: 15,
  };

  // Recent achievements data
  const achievements = [
    {
      id: 1,
      title: 'Academic Excellence',
      description: 'Scored 90%+ in all subjects for Quarter 3',
      date: 'Feb 2026',
      gradient: 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
      icon: 'fas fa-crown',
      borderColor: '#f5af19',
    },
    {
      id: 2,
      title: 'Reading Champion',
      description: 'Completed 50+ books in the reading challenge',
      date: 'Dec 2025',
      gradient: 'var(--success-gradient)',
      icon: 'fas fa-book-reader',
      borderColor: 'var(--success-color)',
    },
    {
      id: 3,
      title: 'Perfect Attendance',
      description: '100% attendance for the entire month',
      date: 'Jan 2026',
      gradient: 'var(--primary-gradient)',
      icon: 'fas fa-running',
      borderColor: 'var(--primary-color)',
    },
  ];

  // Extracurricular activities data
  const activities = [
    {
      id: 1,
      activity: 'Art & Craft Club',
      category: 'Creative Arts',
      schedule: 'Monday, 3:00 PM',
      instructor: 'Ms. Rachel Green',
      status: 'Active',
    },
    {
      id: 2,
      activity: 'Music & Rhymes',
      category: 'Creative Arts',
      schedule: 'Wednesday, 3:30 PM',
      instructor: 'Ms. Emily Davis',
      status: 'Active',
    },
    {
      id: 3,
      activity: 'Sports & Games',
      category: 'Physical Education',
      schedule: 'Friday, 4:00 PM',
      instructor: 'Coach Mike Johnson',
      status: 'Active',
    },
  ];

  return (
    <div className="content-wrapper">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1><i className="fas fa-trophy"></i> Activities & Rewards</h1>
          <p>View Ravi's achievements, badges, and extracurricular activities</p>
        </div>
      </div>

      {/* Rewards Stats */}
      <div className="stats-grid">
        <StatCard
          type="primary"
          icon="fas fa-star"
          title={`${rewardsStats.xp} XP`}
          subtitle="Experience Points"
        >
          Level {rewardsStats.level}
        </StatCard>

        <StatCard
          type="success"
          icon="fas fa-medal"
          title={rewardsStats.badgesEarned.toString()}
          subtitle="Badges Earned"
        >
          This year
        </StatCard>

        <StatCard
          type="warning"
          icon="fas fa-trophy"
          title={rewardsStats.achievements.toString()}
          subtitle="Achievements"
        >
          Total unlocked
        </StatCard>

        <StatCard
          type="info"
          icon="fas fa-fire"
          title={`${rewardsStats.streak} Days`}
          subtitle="Learning Streak"
        >
          Keep it up!
        </StatCard>
      </div>

      {/* Recent Achievements */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-award"></i> Recent Achievements</h2>
        </div>
        <div className="card-body">
          <div className="report-grid">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="report-card"
                style={{ borderLeftColor: achievement.borderColor }}
              >
                <div
                  className="report-card-icon"
                  style={{ background: achievement.gradient }}
                >
                  <i className={achievement.icon}></i>
                </div>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
                <div className="report-meta">
                  <span>
                    <i className="fas fa-calendar"></i> {achievement.date}
                  </span>
                  <span style={{ color: 'var(--success-color)' }}>
                    <i className="fas fa-check-circle"></i> Unlocked
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extracurricular Activities */}
      <div className="page-card">
        <div className="card-header">
          <h2><i className="fas fa-palette"></i> Extracurricular Activities</h2>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Category</th>
                  <th>Day & Time</th>
                  <th>Instructor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr key={activity.id}>
                    <td><strong>{activity.activity}</strong></td>
                    <td>{activity.category}</td>
                    <td>{activity.schedule}</td>
                    <td>{activity.instructor}</td>
                    <td>
                      <span className="status-badge paid">{activity.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;
