import React from 'react';

const Button = ({ children, onClick, variant = 'primary', type = 'button', style, disabled }) => {
  const baseStyle = {
    padding: '0.75rem 1.5rem',
    borderRadius: 'var(--radius-xl)',
    fontWeight: '500',
    fontSize: '0.95rem',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    transition: 'var(--transition)',
    opacity: disabled ? 0.7 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    ...style,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
      color: '#fff',
      boxShadow: 'var(--shadow-md)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--primary)',
      border: '1px solid var(--primary)',
    },
    danger: {
      background: '#EF4444',
      color: '#fff',
    },
    success: {
      background: 'var(--success)',
      color: '#fff',
    }
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      style={{ ...baseStyle, ...variants[variant] }}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          if (variant === 'primary') {
            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
          }
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'none';
          if (variant === 'primary') {
            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
          }
        }
      }}
    >
      {children}
    </button>
  );
};

export default Button;
