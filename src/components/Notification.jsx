import React, { useEffect } from 'react';

/**
 * Notification Component
 * Toast notification that auto-dismisses after 3 seconds
 */
const Notification = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? '#38ef7d' : '#667eea';

  return (
    <div
      className={`notification ${type}`}
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '16px 24px',
        background: bgColor,
        color: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: 10000,
        animation: 'slideIn 0.3s ease',
      }}
    >
      {message}
    </div>
  );
};

export default Notification;
