import React from 'react';

const Table = ({ columns, data, keyField = 'id', onRowClick }) => {
  return (
    <div style={styles.tableContainer}>
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} style={styles.th}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={styles.empty}>No records found</td>
            </tr>
          ) : (
            data.map((row) => (
              <tr 
                key={row[keyField] || Math.random()} 
                style={{
                  ...styles.tr,
                  cursor: onRowClick ? 'pointer' : 'default'
                }}
                onClick={() => onRowClick && onRowClick(row)}
                onMouseEnter={(e) => {
                  if (onRowClick) e.currentTarget.style.background = 'var(--background)';
                }}
                onMouseLeave={(e) => {
                  if (onRowClick) e.currentTarget.style.background = 'transparent';
                }}
              >
                {columns.map((col, idx) => (
                  <td key={idx} style={styles.td}>
                    {col.render ? col.render(row) : row[col.field]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tableContainer: {
    width: '100%',
    overflowX: 'auto',
    background: 'var(--cards)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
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
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    borderBottom: '1px solid var(--border)',
  },
  td: {
    padding: '1rem',
    borderBottom: '1px solid var(--border)',
    color: 'var(--text)',
    fontSize: '0.95rem',
  },
  tr: {
    transition: 'var(--transition)',
  },
  empty: {
    padding: '2rem',
    textAlign: 'center',
    color: 'var(--text-light)',
  }
};

export default Table;
