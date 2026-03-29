import React from 'react';

/**
 * Header Component
 * Top bar with mobile menu toggle and user information
 */
const Header = ({ onMenuToggle, userName = "Mr. & Mrs. Johnson" }) => {
  return (
    <header className="top-bar">
      <button className="mobile-menu-toggle" onClick={onMenuToggle}>
        <i className="fas fa-bars"></i>
      </button>
      <div className="user-info">
        <span className="user-name">{userName}</span>
        <div className="user-avatar">
          <i className="fas fa-user"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
