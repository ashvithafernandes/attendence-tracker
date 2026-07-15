import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';

const CreateClass = () => {
  const [formData, setFormData] = useState({
    class_name: '',
    section: '',
    semester: '',
    subject: '',
    academic_year: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/classes/', formData);
      navigate('/classes');
    } catch (error) {
      console.error(error);
      alert('Failed to create class');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title} className="gradient-text">Create New Class</h1>
        <Button variant="outline" onClick={() => navigate('/classes')}>Back to Classes</Button>
      </div>

      <Card style={styles.card}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Class Name</label>
              <input 
                name="class_name" 
                required 
                value={formData.class_name} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="e.g. Computer Science"
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Section</label>
              <input 
                name="section" 
                required 
                value={formData.section} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="e.g. A"
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Semester</label>
              <input 
                name="semester" 
                required 
                value={formData.semester} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="e.g. 5th Sem"
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Subject</label>
              <input 
                name="subject" 
                required 
                value={formData.subject} 
                onChange={handleChange} 
                style={styles.input}
                placeholder="e.g. Web Development"
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Academic Year</label>
            <input 
              name="academic_year" 
              required 
              value={formData.academic_year} 
              onChange={handleChange} 
              style={styles.input}
              placeholder="e.g. 2026-2027"
            />
          </div>

          <Button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Creating...' : 'Create Class'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
  },
  card: {
    padding: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  row: {
    display: 'flex',
    gap: '1.5rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: '0.9rem',
    color: 'var(--text)',
  },
  input: {
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    outline: 'none',
    fontSize: '1rem',
    transition: 'var(--transition)',
  },
  submitBtn: {
    marginTop: '1rem',
  }
};

export default CreateClass;
