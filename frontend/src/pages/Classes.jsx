import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { FaPlus, FaTrash, FaEye, FaUsers, FaClipboardCheck } from 'react-icons/fa';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchClasses = async () => {
    try {
      const res = await api.get('/classes/');
      setClasses(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this class? All associated students and attendance records will be lost.')) {
      try {
        await api.delete(`/classes/${id}`);
        setClasses(classes.filter(c => c.id !== id));
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title} className="gradient-text">My Classes</h1>
        <Button onClick={() => navigate('/classes/create')} style={styles.createBtn}>
          <FaPlus /> Create Class
        </Button>
      </div>

      {classes.length === 0 ? (
        <div style={styles.empty}>
          <p>You haven't created any classes yet.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {classes.map((cls) => (
            <Card key={cls.id} style={styles.classCard}>
              <div style={styles.cardHeader}>
                <h3 style={styles.className}>{cls.class_name}</h3>
                <span style={styles.badge}>{cls.semester}</span>
              </div>
              
              <div style={styles.cardBody}>
                <p><strong>Subject:</strong> {cls.subject}</p>
                <p><strong>Section:</strong> {cls.section}</p>
                <p><strong>Academic Year:</strong> {cls.academic_year}</p>
              </div>

              <div style={styles.cardActions}>
                <Button variant="outline" onClick={() => navigate(`/classes/${cls.id}/students`)} style={styles.actionBtn}>
                  <FaUsers /> Students
                </Button>
                <Button onClick={() => navigate(`/attendance?classId=${cls.id}`)} style={styles.actionBtn}>
                  <FaClipboardCheck /> Attend
                </Button>
                <button onClick={(e) => handleDelete(e, cls.id)} style={styles.deleteBtn}>
                  <FaTrash />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
  },
  createBtn: {
    padding: '0.75rem 1.5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.5rem',
  },
  classCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  className: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text)',
    margin: 0,
  },
  badge: {
    background: 'var(--background)',
    color: 'var(--primary)',
    padding: '0.25rem 0.75rem',
    borderRadius: 'var(--radius-xl)',
    fontSize: '0.8rem',
    fontWeight: '600',
    border: '1px solid var(--border)',
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    color: 'var(--text-light)',
    fontSize: '0.95rem',
  },
  cardActions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: 'auto',
    alignItems: 'center',
  },
  actionBtn: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.85rem',
  },
  deleteBtn: {
    background: '#FEE2E2',
    color: '#EF4444',
    border: 'none',
    width: '36px',
    height: '36px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  empty: {
    padding: '4rem',
    textAlign: 'center',
    background: 'var(--cards)',
    borderRadius: 'var(--radius-lg)',
    border: '1px dashed var(--border)',
    color: 'var(--text-light)',
  }
};

export default Classes;
