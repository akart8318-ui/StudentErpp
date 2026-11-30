import React, { useState, useEffect } from 'react';
import { BellRing, ChevronRight } from 'lucide-react';

export const MarqueeTicker = ({ onNavigateNotice }) => {
  const [notices, setNotices] = useState([
    { id: '1', title: 'Pre-University Test (PUT) Exam Schedule Announced — Commencing from 18th Nov 2026' },
    { id: '2', title: 'Venue Relocation: KCS-601 Machine Learning Class shifted to Main Seminar Hall 2' },
    { id: '3', title: 'Annual SRGI Smart India Hackathon registrations live — Cash prizes ₹1,50,000' }
  ]);

  useEffect(() => {
    fetch('/api/notices')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setNotices(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="marquee-container" role="region" aria-label="Campus Live Ticker">
      <div className="marquee-badge">
        <BellRing size={14} className="animate-pulse" />
        <span>CAMPUS ALERTS</span>
      </div>

      <div 
        className="marquee-track"
        onClick={onNavigateNotice}
        style={{ cursor: 'pointer' }}
        title="Click to view full Campus Notice Board"
      >
        {/* Render repeated list for continuous marquee loop */}
        {[...notices, ...notices].map((item, idx) => (
          <span 
            key={`${item.id}-${idx}`} 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              fontSize: '0.825rem',
              fontWeight: 500,
              color: '#F8FAFC' 
            }}
          >
            <span style={{ 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--srgi-orange)' 
            }} />
            {item.title}
            <span style={{ opacity: 0.5, marginLeft: '0.5rem' }}>|</span>
          </span>
        ))}
      </div>

      <button 
        onClick={onNavigateNotice}
        style={{
          marginLeft: 'auto',
          background: 'none',
          border: 'none',
          color: '#F8FAFC',
          fontSize: '0.75rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '0.2rem',
          padding: '0 1rem',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          zIndex: 2,
          opacity: 0.9
        }}
      >
        Notice Board <ChevronRight size={14} />
      </button>
    </div>
  );
};
