import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';

const Attendance = () => {
  const [searchParams] = useSearchParams();
  const initialClassId = searchParams.get('classId');
  
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(initialClassId || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const [isUpdate, setIsUpdate] = useState(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get('/classes/');
        setClasses(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingClasses(false);
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!selectedClass || !date) return;

    const fetchStudentsAndAttendance = async () => {
      setLoadingStudents(true);
      try {
        // Fetch students
        const stuRes = await api.get(`/students/class/${selectedClass}`);
        setStudents(stuRes.data);

        // Fetch existing attendance for the date
        const attRes = await api.get(`/attendance/date/${date}?class_id=${selectedClass}`);
        
        const existingAttendance = {};
        if (attRes.data.length > 0) {
          setIsUpdate(true);
          attRes.data.forEach(record => {
            existingAttendance[record.student_id] = record.status;
          });
        } else {
          setIsUpdate(false);
          // Default all to Present
          stuRes.data.forEach(s => {
            existingAttendance[s.id] = 'Present';
          });
        }
        setAttendance(existingAttendance);

      } catch (error) {
        console.error(error);
      } finally {
        setLoadingStudents(false);
      }
    };

    fetchStudentsAndAttendance();
  }, [selectedClass, date]);

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSave = async () => {
    if (!selectedClass || !date) return;
    
    setSaving(true);
    const records = students.map(s => ({
      student_id: s.id,
      attendance_date: date,
      status: attendance[s.id] || 'Absent',
      remarks: ''
    }));

    try {
      if (isUpdate) {
        await api.put(`/attendance/?class_id=${selectedClass}&attendance_date=${date}`, records);
        alert('Attendance updated successfully!');
      } else {
        await api.post(`/attendance/?class_id=${selectedClass}&attendance_date=${date}`, records);
        alert('Attendance marked successfully!');
        setIsUpdate(true);
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || 'Error saving attendance');
    } finally {
      setSaving(false);
    }
  };

  if (loadingClasses) return <Loader />;

  return (
    <div style={styles.container}>
      <h1 style={styles.title} className="gradient-text">Mark Attendance</h1>

      <Card style={styles.controlsCard}>
        <div style={styles.controlGroup}>
          <label style={styles.label}>Select Class</label>
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            style={styles.select}
          >
            <option value="">-- Choose Class --</option>
            {classes.map(c => (
              <option key={c.id} value={c.id}>{c.class_name} ({c.section})</option>
            ))}
          </select>
        </div>

        <div style={styles.controlGroup}>
          <label style={styles.label}>Date</label>
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            style={styles.input}
          />
        </div>
      </Card>

      {selectedClass && date && (
        <Card style={styles.tableCard}>
          {loadingStudents ? (
            <Loader />
          ) : students.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)' }}>No students found in this class.</p>
          ) : (
            <>
              <div style={styles.tableHeader}>
                <h3>Students List</h3>
                <span style={styles.countBadge}>Total: {students.length}</span>
              </div>
              
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Roll No</th>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id} style={styles.tr}>
                        <td style={styles.td}>{student.roll_no}</td>
                        <td style={styles.td}>{student.student_name}</td>
                        <td style={styles.td}>
                          <div style={styles.statusButtons}>
                            {['Present', 'Absent', 'Late', 'Leave'].map(status => (
                              <button
                                key={status}
                                onClick={() => handleStatusChange(student.id, status)}
                                style={{
                                  ...styles.statusBtn,
                                  ...(attendance[student.id] === status ? styles.activeStatus(status) : {})
                                }}
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={styles.actions}>
                <Button onClick={handleSave} disabled={saving} style={styles.saveBtn}>
                  {saving ? 'Saving...' : isUpdate ? 'Update Attendance' : 'Save Attendance'}
                </Button>
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
  },
  controlsCard: {
    display: 'flex',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  controlGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    flex: 1,
    minWidth: '200px',
  },
  label: {
    fontWeight: '500',
    fontSize: '0.9rem',
    color: 'var(--text)',
  },
  select: {
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    outline: 'none',
    fontSize: '1rem',
    background: 'var(--background)',
  },
  input: {
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    outline: 'none',
    fontSize: '1rem',
    background: 'var(--background)',
  },
  tableCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  tableHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countBadge: {
    background: 'var(--background)',
    padding: '0.25rem 0.75rem',
    borderRadius: 'var(--radius-xl)',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-light)',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  th: {
    padding: '1rem',
    background: 'var(--background)',
    color: 'var(--text-light)',
    fontWeight: '600',
    fontSize: '0.875rem',
    borderBottom: '1px solid var(--border)',
  },
  td: {
    padding: '1rem',
    borderBottom: '1px solid var(--border)',
    color: 'var(--text)',
    verticalAlign: 'middle',
  },
  tr: {
    transition: 'var(--transition)',
    ':hover': {
      background: 'var(--background)'
    }
  },
  statusButtons: {
    display: 'flex',
    gap: '0.5rem',
  },
  statusBtn: {
    padding: '0.4rem 0.75rem',
    borderRadius: 'var(--radius-xl)',
    border: '1px solid var(--border)',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '500',
    transition: 'var(--transition)',
    color: 'var(--text-light)',
  },
  activeStatus: (status) => {
    const colors = {
      Present: 'var(--success)',
      Absent: '#EF4444',
      Late: 'var(--accent)',
      Leave: 'var(--primary)'
    };
    return {
      background: colors[status],
      color: '#fff',
      borderColor: colors[status],
      boxShadow: 'var(--shadow-sm)'
    };
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '1rem',
  },
  saveBtn: {
    minWidth: '200px',
  }
};

export default Attendance;
