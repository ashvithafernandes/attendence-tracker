import React from 'react';
import { FaUserCircle, FaBell, FaSearch } from 'react-icons/fa';

const Navbar = ({ teacherName }) => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.searchContainer}>
        <FaSearch style={styles.searchIcon} />
        <input type="text" placeholder="Search..." style={styles.searchInput} />
      </div>
      <div style={styles.profileContainer}>
        <div style={styles.iconWrapper}>
          <FaBell />
          <span style={styles.badge}></span>
        </div>
        <div style={styles.userInfo}>
          <span style={styles.name}>{teacherName || 'Teacher'}</span>
          <FaUserCircle size={28} color="var(--primary)" />
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    background: 'var(--cards)',
    boxShadow: 'var(--shadow-sm)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--background)',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-xl)',
    width: '300px',
  },
  searchIcon: {
    color: 'var(--text-light)',
    marginRight: '0.5rem',
  },
  searchInput: {
    border: 'none',
    background: 'transparent',
    outline: 'none',
    width: '100%',
    color: 'var(--text)',
  },
  profileContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  iconWrapper: {
    position: 'relative',
    color: 'var(--text-light)',
    cursor: 'pointer',
    fontSize: '1.2rem',
  },
  badge: {
    position: 'absolute',
    top: '-2px',
    right: '-2px',
    width: '8px',
    height: '8px',
    background: 'var(--accent)',
    borderRadius: '50%',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    cursor: 'pointer',
  },
  name: {
    fontWeight: '500',
    color: 'var(--text)',
  }
};

export default Navbar;
