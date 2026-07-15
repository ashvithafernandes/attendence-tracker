import React from 'react';

const Card = ({ children, style, onClick }) => {
  return (
    <div 
      style={{ ...styles.card, ...style }} 
      onClick={onClick}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        }
      }}
    >
      {children}
    </div>
  );
};

const styles = {
  card: {
    background: 'var(--cards)',
    borderRadius: 'var(--radius-lg)',
    padding: '1.5rem',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--border)',
    transition: 'var(--transition)',
    cursor: 'default',
  }
};

export default Card;
