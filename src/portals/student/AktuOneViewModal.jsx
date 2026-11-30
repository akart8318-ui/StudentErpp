import React, { useState } from 'react';
import { Search, Printer, X, ShieldCheck, CheckCircle2, GraduationCap, Globe } from 'lucide-react';

export const AktuOneViewModal = ({ defaultRollNo, defaultDob, onClose }) => {
  const [rollNo, setRollNo] = useState(defaultRollNo || '');
  const [dob, setDob] = useState(defaultDob || '2004-01-01');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const fetchAktuResult = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/academics/aktu-one-view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rollNo, dob })
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.record);
      }
    } catch (err) {
      console.error('Error fetching AKTU One View:', err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch initial result
  React.useEffect(() => {
    fetchAktuResult();
  }, []);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-content modal-large print-area" 
        style={{ padding: '2rem' }} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar / Header Form (Hidden in Print) */}
        <div className="no-print" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ backgroundColor: 'rgba(26, 59, 139, 0.12)', color: 'var(--srgi-navy)', padding: '0.5rem', borderRadius: '8px' }}>
                <Globe size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--srgi-navy)' }}>
                  AKTU One View Result Gateway
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Live API Query to aktu.ac.in Examination Scorecard
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {result && (
                <button onClick={() => window.print()} className="btn-primary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}>
                  <Printer size={15} /> Print Scorecard
                </button>
              )}
              <button onClick={onClose} className="btn-outline" style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}>
                <X size={15} /> Close
              </button>
            </div>
          </div>

          <form onSubmit={fetchAktuResult} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                AKTU Roll Number:
              </label>
              <input 
                type="text" 
                value={rollNo} 
                onChange={(e) => setRollNo(e.target.value)} 
                required
                style={{
                  width: '100%',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-main)',
                  fontSize: '0.85rem'
                }}
              />
            </div>
            <div style={{ flex: '1 1 180px' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Date of Birth (DOB):
              </label>
              <input 
                type="date" 
                value={dob} 
                onChange={(e) => setDob(e.target.value)} 
                required
                style={{
                  width: '100%',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-main)',
                  fontSize: '0.85rem'
                }}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="btn-orange" 
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.85rem', height: '38px' }}
            >
              <Search size={16} /> {loading ? 'Fetching...' : 'Query One View'}
            </button>
          </form>
        </div>

        {/* Official AKTU One View Rendered Card */}
        {result && (
          <div style={{
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            border: '2px solid #1E3A8A',
            borderRadius: '10px',
            padding: '2rem',
            position: 'relative'
          }}>
            {/* AKTU Official Header */}
            <div style={{ textAlign: 'center', borderBottom: '2px solid #1E3A8A', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#1E3A8A', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh, Lucknow
              </h2>
              <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#B91C1C', marginTop: '0.2rem' }}>
                ONE VIEW EXAMINATION RESULT PORTAL
              </p>
              <p style={{ fontSize: '0.78rem', color: '#475569', fontWeight: 600 }}>
                Institute: 133 — SR GROUP OF INSTITUTIONS COLLEGE OF ENGG. & TECH., JHANSI
              </p>
            </div>

            {/* Candidate Metadata Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.75rem',
              backgroundColor: '#F8FAFC',
              border: '1px solid #CBD5E1',
              borderRadius: '6px',
              padding: '1rem',
              marginBottom: '1.5rem',
              fontSize: '0.82rem'
            }}>
              <div>
                <span style={{ color: '#64748B' }}>Roll Number: </span>
                <strong style={{ color: '#1E3A8A' }}>{result.rollNo}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B' }}>Candidate Name: </span>
                <strong style={{ color: '#0F172A' }}>{result.name}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B' }}>Father's Name: </span>
                <strong style={{ color: '#0F172A' }}>{result.fatherName}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B' }}>Mother's Name: </span>
                <strong style={{ color: '#0F172A' }}>{result.motherName}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B' }}>Course & Branch: </span>
                <strong style={{ color: '#0F172A' }}>{result.course} ({result.branch})</strong>
              </div>
              <div>
                <span style={{ color: '#64748B' }}>Enrollment Status: </span>
                <span style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '0.15rem 0.45rem', borderRadius: '4px', fontWeight: 700 }}>
                  {result.status}
                </span>
              </div>
            </div>

            {/* Semester-Wise SGPA Scorecard */}
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1E3A8A', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
              Semester Performance & SGPA Summary
            </h4>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.25rem', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#1E3A8A', color: '#FFFFFF' }}>
                  <th style={{ padding: '0.6rem', textAlign: 'left' }}>Semester</th>
                  <th style={{ padding: '0.6rem', textAlign: 'center' }}>Academic Session</th>
                  <th style={{ padding: '0.6rem', textAlign: 'center' }}>Credits</th>
                  <th style={{ padding: '0.6rem', textAlign: 'center' }}>SGPA</th>
                  <th style={{ padding: '0.6rem', textAlign: 'center' }}>Result Status</th>
                </tr>
              </thead>
              <tbody>
                {(result.semesters || []).map((s, idx) => (
                  <tr key={s.sem} style={{ borderBottom: '1px solid #E2E8F0', backgroundColor: idx % 2 === 0 ? '#FFF' : '#F8FAFC' }}>
                    <td style={{ padding: '0.6rem', fontWeight: 700, color: '#1E3A8A' }}>{s.sem}</td>
                    <td style={{ padding: '0.6rem', textAlign: 'center' }}>{s.session}</td>
                    <td style={{ padding: '0.6rem', textAlign: 'center' }}>{s.credits}</td>
                    <td style={{ padding: '0.6rem', textAlign: 'center', fontWeight: 800, color: '#059669', fontSize: '0.95rem' }}>
                      {s.sgpa}
                    </td>
                    <td style={{ padding: '0.6rem', textAlign: 'center' }}>
                      <span style={{
                        backgroundColor: s.status === 'PASS' ? '#DCFCE7' : '#FEF3C7',
                        color: s.status === 'PASS' ? '#166534' : '#B45309',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontWeight: 700,
                        fontSize: '0.75rem'
                      }}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Final CGPA & Division Banner */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#EFF6FF',
              border: '2px solid #BFDBFE',
              borderRadius: '8px',
              padding: '1rem',
              marginTop: '1rem'
            }}>
              <div>
                <span style={{ fontSize: '0.78rem', color: '#475569', display: 'block', fontWeight: 600 }}>Cumulative Grade Point Average (CGPA)</span>
                <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#1E3A8A' }}>{result.overallCgpa} / 10.0</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.78rem', color: '#475569', display: 'block', fontWeight: 600 }}>Classification / Division</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#059669' }}>{result.division}</span>
              </div>
            </div>

            <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.72rem', color: '#64748B' }}>
              Data electronically fetched from AKTU One View API • Controller of Examinations, Lucknow.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
