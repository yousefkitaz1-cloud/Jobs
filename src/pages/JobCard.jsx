import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function JobCard({ job }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const sourceStyles = {
    LinkedIn: { backgroundColor: 'rgba(59,130,246,0.1)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.2)' },
    Indeed: { backgroundColor: 'rgba(234,179,8,0.1)', color: '#facc15', border: '1px solid rgba(234,179,8,0.2)' },
    Glassdoor: { backgroundColor: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' },
  };

  return (
    
  <div
  onClick={() => navigate(`/job/${job.id}`)}
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
  className="job-card"
  style={{
    border: hovered ? '1px solid rgba(99,102,241,0.5)' : '1px solid rgba(255,255,255,0.08)',
    borderRadius: '16px',
    padding: '20px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  }}
>
    
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <h3 style={{ color: hovered ? '#60a5fa' : '#ffffff', fontWeight: '700', fontSize: '17px', marginBottom: '4px', transition: 'color 0.2s' }}>
            {job.title}
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>{job.company}</p>
        </div>
        <span style={{
          ...sourceStyles[job.source] || { backgroundColor: 'rgba(107,114,128,0.1)', color: '#9ca3af', border: '1px solid rgba(107,114,128,0.2)' },
          fontSize: '12px',
          fontWeight: '600',
          padding: '4px 12px',
          borderRadius: '999px',
        }}>
          {job.source}
        </span>
      </div>

      {/* Location */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280', fontSize: '14px', marginBottom: '16px' }}>
        <span>📍</span>
        <span>{job.location}</span>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <span style={{ color: '#60a5fa', fontWeight: '600', fontSize: '14px' }}>
          {job.salary || 'Salary not specified'}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            alert('Save feature coming soon!');
          }}
          style={{ color: '#4b5563', fontSize: '20px', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
          onMouseEnter={(e) => e.target.style.color = '#f87171'}
          onMouseLeave={(e) => e.target.style.color = '#4b5563'}
        >
          ♥
        </button>
      </div>
    </div>
  );
}

export default JobCard;