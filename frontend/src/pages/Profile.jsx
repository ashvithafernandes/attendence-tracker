import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { FaUserCircle } from 'react-icons/fa';

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title} className="gradient-text">Teacher Profile</h1>
      
      <Card style={styles.card}>
        <div style={styles.header}>
          <FaUserCircle size={80} color="var(--primary)" />
          <div>
            <h2 style={styles.name}>Teacher</h2>
            <p style={styles.email}>Currently Logged In</p>
          </div>
        </div>
        
        <div style={styles.details}>
          <div style={styles.detailGroup}>
            <label style={styles.label}>Role</label>
            <p style={styles.value}>Administrator / Teacher</p>
          </div>
          <div style={styles.detailGroup}>
            <label style={styles.label}>Status</label>
            <p style={styles.value}><span style={styles.statusBadge}>Active</span></p>
          </div>
        </div>

        <div style={styles.actions}>
          <Button variant="outline">Change Password</Button>
          <Button variant="danger" onClick={handleLogout}>Logout</Button>
        </div>
      </Card>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
  },
  card: {
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '2rem',
  },
  name: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: 'var(--text)',
    marginBottom: '0.5rem',
  },
  email: {
    color: 'var(--text-light)',
    fontSize: '1rem',
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  detailGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-light)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  value: {
    fontSize: '1.1rem',
    color: 'var(--text)',
  },
  statusBadge: {
    background: 'rgba(34, 197, 94, 0.1)',
    color: 'var(--success)',
    padding: '0.25rem 0.75rem',
    borderRadius: 'var(--radius-xl)',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
  }
};

export default Profile;
