import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import { FaCloudUploadAlt, FaFileExcel, FaArrowLeft } from 'react-icons/fa';

const UploadStudents = () => {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    const validTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
    if (validTypes.includes(selectedFile.type) || selectedFile.name.endsWith('.xlsx') || selectedFile.name.endsWith('.xls')) {
      setFile(selectedFile);
    } else {
      alert('Please select a valid Excel file (.xlsx or .xls)');
    }
  };

  const onUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      await api.post(`/students/class/${classId}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Students uploaded successfully!');
      navigate(`/classes/${classId}/students`);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || 'Error uploading file');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleGroup}>
          <button onClick={() => navigate(`/classes/${classId}/students`)} style={styles.backBtn}>
            <FaArrowLeft />
          </button>
          <h1 style={styles.title} className="gradient-text">Upload Students</h1>
        </div>
      </div>

      <Card style={styles.card}>
        <div 
          style={{
            ...styles.dropZone,
            ...(dragActive ? styles.dropZoneActive : {})
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={onUploadClick}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept=".xlsx, .xls"
            onChange={handleChange}
            style={{ display: 'none' }}
          />
          
          <FaCloudUploadAlt style={styles.uploadIcon} />
          <h3 style={styles.dropTitle}>Drag & Drop Excel File Here</h3>
          <p style={styles.dropSubtitle}>or click to browse from your computer</p>
          
          <div style={styles.formats}>Supported formats: .xlsx, .xls</div>
        </div>

        {file && (
          <div style={styles.fileInfo}>
            <FaFileExcel size={32} color="#10B981" />
            <div style={styles.fileDetails}>
              <span style={styles.fileName}>{file.name}</span>
              <span style={styles.fileSize}>{(file.size / 1024).toFixed(2)} KB</span>
            </div>
            <button onClick={() => setFile(null)} style={styles.removeBtn}>Remove</button>
          </div>
        )}

        <div style={styles.actions}>
          <Button 
            disabled={!file || loading} 
            onClick={handleUpload}
            style={styles.uploadSubmitBtn}
          >
            {loading ? 'Uploading...' : 'Upload Students'}
          </Button>
        </div>
      </Card>
      
      <div style={styles.instructions}>
        <h3>Excel File Format Instructions:</h3>
        <p>The Excel file must have a header row with the following exact column names (case-insensitive):</p>
        <ul>
          <li><strong>USN</strong> (University Seat Number)</li>
          <li><strong>Roll_No</strong> (Roll Number)</li>
          <li><strong>Student_Name</strong> (Full Name)</li>
          <li><strong>Email</strong> (Optional)</li>
          <li><strong>Phone</strong> (Optional)</li>
        </ul>
      </div>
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
    alignItems: 'center',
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
  card: {
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  dropZone: {
    border: '2px dashed var(--primary)',
    borderRadius: 'var(--radius-lg)',
    padding: '4rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(59, 130, 246, 0.03)',
    cursor: 'pointer',
    transition: 'var(--transition)',
    textAlign: 'center',
  },
  dropZoneActive: {
    background: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'var(--secondary)',
  },
  uploadIcon: {
    fontSize: '4rem',
    color: 'var(--primary)',
    marginBottom: '1rem',
  },
  dropTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text)',
    marginBottom: '0.5rem',
  },
  dropSubtitle: {
    color: 'var(--text-light)',
    marginBottom: '1rem',
  },
  formats: {
    fontSize: '0.85rem',
    color: 'var(--text-light)',
    background: 'var(--background)',
    padding: '0.25rem 0.75rem',
    borderRadius: 'var(--radius-xl)',
  },
  fileInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    background: 'var(--background)',
    padding: '1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
  },
  fileDetails: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  fileName: {
    fontWeight: '600',
    color: 'var(--text)',
  },
  fileSize: {
    fontSize: '0.85rem',
    color: 'var(--text-light)',
  },
  removeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#EF4444',
    cursor: 'pointer',
    fontWeight: '500',
    padding: '0.5rem',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
  },
  uploadSubmitBtn: {
    minWidth: '200px',
  },
  instructions: {
    background: 'var(--cards)',
    padding: '2rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--border)',
  }
};

export default UploadStudents;
