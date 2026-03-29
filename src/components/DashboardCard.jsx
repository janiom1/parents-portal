import React from 'react';
import { Link } from 'react-router-dom';

/**
 * DashboardCard Component
 * Reusable card container with header, body, and optional link
 */
const DashboardCard = ({ 
  title, 
  icon, 
  viewAllLink, 
  className = '', 
  children 
}) => {
  return (
    <div className={`dashboard-card ${className}`}>
      <div className="card-header">
        <h2>
          <i className={icon}></i> {title}
        </h2>
        {viewAllLink && (
          <Link to={viewAllLink} className="view-all">
            View All
          </Link>
        )}
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;
