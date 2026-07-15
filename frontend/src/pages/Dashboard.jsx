import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Loader from '../components/Loader';
import { FaChalkboardTeacher, FaUsers, FaCalendarCheck, FaPercentage } from 'react-icons/fa';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalClasses: 0,
    totalStudents: 0,
    todayAttendance: 0,
    overallPercentage: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const classesRes = await api.get('/classes/');
        const classes = classesRes.data;
        
        let totalStudents = 0;
        // In a real app, you might want a specific stats endpoint
        for (let cls of classes) {
          const studentsRes = await api.get(`/students/class/${cls.id}`);
          totalStudents += studentsRes.data.length;
        }

        setStats({
          totalClasses: classes.length,
          totalStudents: totalStudents,
          todayAttendance: 'N/A', // Placeholder for today's logic
          overallPercentage: 'N/A' // Placeholder
        });
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  const statCards = [
    { title: 'Total Classes', value: stats.totalClasses, icon: <FaChalkboardTeacher size={24} />, color: 'var(--primary)' },
    { title: 'Total Students', value: stats.totalStudents, icon: <FaUsers size={24} />, color: 'var(--accent)' },
    { title: "Today's Attendance", value: stats.todayAttendance, icon: <FaCalendarCheck size={24} />, color: 'var(--success)' },
    { title: 'Overall Attendance', value: `${stats.overallPercentage}%`, icon: <FaPercentage size={24} />, color: 'var(--secondary)' },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title} className="gradient-text">Dashboard Overview</h1>
      
      <div style={styles.statsGrid}>
        {statCards.map((stat, idx) => (
          <Card key={idx} style={styles.statCard}>
            <div style={styles.statIconWrapper(stat.color)}>
              {stat.icon}
            </div>
            <div>
              <p style={styles.statTitle}>{stat.title}</p>
              <h3 style={styles.statValue}>{stat.value}</h3>
            </div>
          </Card>
        ))}
      </div>

      <div style={styles.recentActivity}>
        <Card>
          <h2 style={{ marginBottom: '1rem' }}>Recent Activity</h2>
          <p style={{ color: 'var(--text-light)' }}>No recent activity to display.</p>
        </Card>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '2rem 1.5rem',
  },
  statIconWrapper: (color) => ({
    width: '60px',
    height: '60px',
    borderRadius: 'var(--radius-full, 50%)',
    background: `${color}15`, // adding transparency
    color: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),
  statTitle: {
    color: 'var(--text-light)',
    fontSize: '0.9rem',
    fontWeight: '500',
    marginBottom: '0.25rem',
  },
  statValue: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: 'var(--text)',
  },
  recentActivity: {
    marginTop: '1rem',
  }
};

export default Dashboard;
