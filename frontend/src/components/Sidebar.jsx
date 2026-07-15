import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaHome, FaChalkboardTeacher, FaClipboardList, FaChartBar, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <FaHome /> },
    { path: '/classes', name: 'Classes', icon: <FaChalkboardTeacher /> },
    { path: '/attendance', name: 'Attendance', icon: <FaClipboardList /> },
    { path: '/reports', name: 'Reports', icon: <FaChartBar /> },
    { path: '/profile', name: 'Profile', icon: <FaUser /> },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}></div>
        <h2>Attendance</h2>
      </div>
      
      <div style={styles.navMenu}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.activeLink : {}),
            })}
          >
            <span style={styles.icon}>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </div>

      <div style={styles.logoutWrapper}>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          <FaSignOutAlt style={styles.icon} />
          Logout
        </button>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '260px',
    background: 'var(--cards)',
    height: '100vh',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    position: 'sticky',
    top: 0,
  },
  logo: {
    padding: '2rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'var(--primary)',
  },
  logoIcon: {
    width: '32px',
    height: '32px',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    borderRadius: 'var(--radius-md)',
  },
  navMenu: {
    flex: 1,
    padding: '0 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-light)',
    transition: 'var(--transition)',
    fontWeight: '500',
    textDecoration: 'none',
  },
  activeLink: {
    background: 'var(--primary)',
    color: '#fff',
    boxShadow: 'var(--shadow-md)',
  },
  icon: {
    marginRight: '1rem',
    fontSize: '1.2rem',
  },
  logoutWrapper: {
    padding: '1.5rem 1rem',
    borderTop: '1px solid var(--border)',
  },
  logoutBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    color: '#EF4444',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'var(--transition)',
    fontSize: '1rem',
  }
};

export default Sidebar;
