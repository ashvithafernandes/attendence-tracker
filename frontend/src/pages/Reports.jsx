import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Table from '../components/Table';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { FaDownload } from 'react-icons/fa';

const Reports = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingReport, setLoadingReport] = useState(false);
  const [filter, setFilter] = useState('all'); // all, excellent, defaulters

  useEffect(() => {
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
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!selectedClass) {
      setReportData([]);
      return;
    }

    const fetchReport = async () => {
      setLoadingReport(true);
      try {
        const res = await api.get(`/attendance/class/${selectedClass}/percentage`);
        setReportData(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingReport(false);
      }
    };
    fetchReport();
  }, [selectedClass]);

  const filteredData = reportData.filter(student => {
    if (filter === 'excellent') return student.percentage >= 75;
    if (filter === 'defaulters') return student.percentage < 75;
    return true;
  });

  const columns = [
    { header: 'USN', field: 'usn' },
    { header: 'Name', field: 'student_name' },
    { header: 'Present Days', field: 'present_days' },
    { header: 'Total Days', field: 'total_days' },
    { 
      header: 'Percentage', 
      render: (row) => (
        <div style={styles.progressContainer}>
          <div style={styles.progressText}>
            <span>{row.percentage}%</span>
            <span style={{ 
              color: row.percentage >= 75 ? 'var(--success)' : '#EF4444',
              fontWeight: '600' 
            }}>
              {row.percentage >= 75 ? 'Good' : 'Shortage'}
            </span>
          </div>
          <div style={styles.progressBarBg}>
            <div 
              style={{
                ...styles.progressBarFill, 
                width: `${row.percentage}%`,
                background: row.percentage >= 75 ? 'var(--success)' : '#EF4444'
              }}
            ></div>
          </div>
        </div>
      )
    }
  ];

  const downloadCSV = () => {
    if (filteredData.length === 0) return;
    const headers = ['USN', 'Name', 'Present Days', 'Total Days', 'Percentage'];
    const rows = filteredData.map(r => [r.usn, r.student_name, r.present_days, r.total_days, r.percentage]);
    
    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <Loader />;

  return (
    <div style={styles.container}>
      <h1 style={styles.title} className="gradient-text">Attendance Reports</h1>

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

        {selectedClass && (
          <div style={styles.filterGroup}>
            <label style={styles.label}>Filter</label>
            <div style={styles.filterBtns}>
              <button 
                style={filter === 'all' ? styles.activeFilter : styles.filterBtn}
                onClick={() => setFilter('all')}
              >All Students</button>
              <button 
                style={filter === 'excellent' ? styles.activeFilter : styles.filterBtn}
                onClick={() => setFilter('excellent')}
              >Above 75%</button>
              <button 
                style={filter === 'defaulters' ? styles.activeFilter : styles.filterBtn}
                onClick={() => setFilter('defaulters')}
              >Defaulters (&lt; 75%)</button>
            </div>
          </div>
        )}
      </Card>

      {selectedClass && (
        <Card style={styles.reportCard}>
          {loadingReport ? (
            <Loader />
          ) : reportData.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)' }}>No attendance records found for this class.</p>
          ) : (
            <>
              <div style={styles.reportHeader}>
                <h3>Report Summary</h3>
                <Button variant="outline" onClick={downloadCSV}>
                  <FaDownload /> Download CSV
                </Button>
              </div>
              <Table columns={columns} data={filteredData} />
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
    flexDirection: 'column',
    gap: '1.5rem',
  },
  controlGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    maxWidth: '300px',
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
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  filterBtns: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  filterBtn: {
    padding: '0.5rem 1rem',
    background: 'var(--background)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    cursor: 'pointer',
    color: 'var(--text-light)',
    transition: 'var(--transition)',
  },
  activeFilter: {
    padding: '0.5rem 1rem',
    background: 'var(--primary)',
    border: '1px solid var(--primary)',
    borderRadius: 'var(--radius-xl)',
    cursor: 'pointer',
    color: '#fff',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition)',
  },
  reportCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  reportHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    width: '100%',
    minWidth: '150px',
  },
  progressText: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
  },
  progressBarBg: {
    width: '100%',
    height: '8px',
    background: 'var(--border)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 1s ease-in-out',
  }
};

export default Reports;
