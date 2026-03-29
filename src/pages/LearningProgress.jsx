import React from 'react';

/**
 * Learning Progress Page Component
 * Displays subject-wise progress and personalized tips
 */
const LearningProgress = () => {

  // Subject-wise progress data (Current month)
  const subjectsProgress = [
    {
      name: 'English',
      icon: 'book',
      percentage: 92,
      gradient: 'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)',
      comment: 'Excellent alphabet recognition and simple words. Keep encouraging reading practice.',
    },
    {
      name: 'Mathematics',
      icon: 'calculator',
      percentage: 85,
      gradient: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
      comment: 'Good understanding of numbers 1-20. Continue practice with counting and basic addition.',
    },
    {
      name: 'EVS',
      icon: 'leaf',
      percentage: 88,
      gradient: 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)',
      comment: 'Shows great interest in learning about family and surroundings. Encourage nature walks.',
    },
    {
      name: 'Gujarati',
      icon: 'language',
      percentage: 80,
      gradient: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
      comment: 'Making good progress with Gujarati alphabets. Practice writing at home.',
    },
    {
      name: 'Hindi',
      icon: 'book-reader',
      percentage: 78,
      gradient: 'linear-gradient(90deg, #fa709a 0%, #fee140 100%)',
      comment: 'Learning Hindi letters well. Daily practice will help improve writing skills.',
    },
  ];

  // Last month's progress data for comparison
  const lastMonthProgress = [
    { name: 'English', percentage: 88 },
    { name: 'Mathematics', percentage: 80 },
    { name: 'EVS', percentage: 82 },
    { name: 'Gujarati', percentage: 75 },
    { name: 'Hindi', percentage: 73 },
  ];

  // Calculate overall progress (average of all subjects)
  const overallProgress = Math.round(
    subjectsProgress.reduce((sum, subject) => sum + subject.percentage, 0) / subjectsProgress.length
  );

  // Calculate last month's overall progress
  const lastMonthOverall = Math.round(
    lastMonthProgress.reduce((sum, subject) => sum + subject.percentage, 0) / lastMonthProgress.length
  );

  // Calculate growth (difference between current and last month)
  const growthThisMonth = overallProgress - lastMonthOverall;

  // Parent tips data
  const parentTips = [
    {
      icon: 'star',
      title: 'Strengths',
      gradient: 'var(--success-gradient)',
      description: 'Ravi excels in English and collaborative activities. Encourage him to participate in group discussions and writing competitions.',
    },
    {
      icon: 'bullseye',
      title: 'Focus Areas',
      gradient: 'var(--info-gradient)',
      description: 'Science concepts need more practice. Consider educational videos and interactive experiments at home to strengthen understanding.',
    },
    {
      icon: 'book-reader',
      title: 'Reading Habits',
      gradient: 'var(--warning-gradient)',
      description: "Ravi's reading skills are excellent! Introduce age-appropriate novels to further develop vocabulary and comprehension.",
    },
    {
      icon: 'clock',
      title: 'Study Routine',
      gradient: 'var(--primary-gradient)',
      description: 'Maintain a consistent study schedule. 20-30 minutes daily practice in each subject yields best results.',
    },
  ];

  return (
    <div className="content-wrapper">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1><i className="fas fa-chart-line"></i> Learning Progress</h1>
          <p>Track Ravi's skill development and learning journey</p>
        </div>
      </div>

      {/* Overall Progress Card */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-body">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: '48px',
                  fontWeight: 700,
                  color: 'var(--primary-color)',
                  marginBottom: '8px',
                }}
              >
                {overallProgress}%
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                Overall Progress
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: '48px',
                  fontWeight: 700,
                  color: growthThisMonth >= 0 ? 'var(--success-color)' : 'var(--danger-color)',
                  marginBottom: '8px',
                }}
              >
                {growthThisMonth >= 0 ? '+' : ''}{growthThisMonth}%
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                Growth This Month
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject-wise Progress */}
      <div className="page-card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-graduation-cap"></i> Subject-wise Progress</h2>
        </div>
        <div className="card-body">
          {subjectsProgress.map((subject, index) => (
            <div key={index} className="progress-item">
              <div className="progress-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <i
                    className={`fas fa-${subject.icon}`}
                    style={{ fontSize: '20px', color: 'var(--primary-color)' }}
                  ></i>
                  <span className="subject">{subject.name}</span>
                </div>
                <span className="percentage">{subject.percentage}%</span>
              </div>
              <div className="progress-bar large">
                <div
                  className="progress-fill"
                  style={{ width: `${subject.percentage}%`, background: subject.gradient }}
                ></div>
              </div>
              <p
                style={{
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  marginTop: '8px',
                }}
              >
                {subject.comment}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Parent Tips */}
      <div className="page-card" style={{ marginTop: '24px' }}>
        <div className="card-header">
          <h2><i className="fas fa-lightbulb"></i> Personalized Tips for Parents</h2>
        </div>
        <div className="card-body">
          <div className="tips-grid">
            {parentTips.map((tip, index) => (
              <div key={index} className="tip-card">
                <div className="tip-icon" style={{ background: tip.gradient }}>
                  <i className={`fas fa-${tip.icon}`}></i>
                </div>
                <h4>{tip.title}</h4>
                <p>{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningProgress;
