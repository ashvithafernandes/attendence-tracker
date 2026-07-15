import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Table from '../components/Table';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { FaTrash, FaUpload, FaArrowLeft } from 'react-icons/fa';

const Students = () => {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchStudents = async () => {
    try {
      const res = await api.get(`/students/class/${classId}`);
      setStudents(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [classId]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        setStudents(students.filter(s => s.id !== id));
      } catch (error) {
        console.error(error);
      }
    }
  };

  const filteredStudents = students.filter(s => 
    s.student_name.toLowerCase().includes(search.toLowerCase()) ||
    s.usn.toLowerCase().includes(search.toLowerCase()) ||
    s.roll_no.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { header: 'Roll No', field: 'roll_no' },
    { header: 'USN', field: 'usn' },
    { header: 'Name', field: 'student_name' },
    { header: 'Email', field: 'email' },
    { header: 'Phone', field: 'phone' },
    { 
      header: 'Actions', 
      render: (row) => (
        <button onClick={() => handleDelete(row.id)} style={styles.deleteBtn}>
          <FaTrash />
        </button>
      )
    }
  ];

  if (loading) return <Loader />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleGroup}>
          <button onClick={() => navigate('/classes')} style={styles.backBtn}>
            <FaArrowLeft />
          </button>
          <h1 style={styles.title} className="gradient-text">Class Students</h1>
        </div>
        <Button onClick={() => navigate(`/classes/${classId}/upload`)} style={styles.uploadBtn}>
          <FaUpload /> Upload Students
        </Button>
      </div>

      <div style={styles.controls}>
        <input 
          type="text" 
          placeholder="Search by name, USN, or Roll No..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      <Table columns={columns} data={filteredStudents} />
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
  titleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  backBtn: {
    background: 'var(--cards)',
    border: '1px solid var(--border)',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'var(--text-light)',
    transition: 'var(--transition)',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    margin: 0,
  },
  uploadBtn: {
    padding: '0.75rem 1.5rem',
  },
  controls: {
    display: 'flex',
    marginBottom: '1rem',
  },
  searchInput: {
    padding: '0.75rem 1.5rem',
    borderRadius: 'var(--radius-xl)',
    border: '1px solid var(--border)',
    outline: 'none',
    fontSize: '1rem',
    width: '100%',
    maxWidth: '400px',
    background: 'var(--cards)',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition)',
  },
  deleteBtn: {
    background: '#FEE2E2',
    color: '#EF4444',
    border: 'none',
    width: '32px',
    height: '32px',
    borderRadius: 'var(--radius-md)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'var(--transition)',
  }
};

export default Students;
