import React from 'react';

/**
 * StatCard Component
 * Reusable card component for displaying statistics with icon and progress
 */
const StatCard = ({ 
  type = 'primary', 
  icon, 
  title, 
  subtitle, 
  progress, 
  progressLabel, 
  badge, 
  details,
  children 
}) => {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-icon">
        <i className={icon}></i>
      </div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p>{subtitle}</p>
        
        {/* Progress Bar */}
        {progress && (
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        )}
        
        {/* Progress Label */}
        {progressLabel && (
          <span className="progress-label">{progressLabel}</span>
        )}
        
        {/* Badge */}
        {badge && (
          <div className="streak-badge">
            <i className="fas fa-award"></i> {badge}
          </div>
        )}
        
        {/* Additional Details */}
        {details && (
          <div className="attendance-detail">
            {details.map((detail, index) => (
              <span key={index}>{detail}</span>
            ))}
          </div>
        )}
        
        {/* Stat Label */}
        {!progressLabel && !badge && !details && children && (
          <span className="stat-label">{children}</span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
