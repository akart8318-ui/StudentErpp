import React, { useState, useEffect } from 'react';
import { Award, BookOpen, CheckCircle, Clock, ExternalLink, Globe, Sparkles } from 'lucide-react';
import { AktuOneViewModal } from './AktuOneViewModal';

export const AcademicsScorecard = ({ rollNo }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAktuModal, setShowAktuModal] = useState(false);

  useEffect(() => {
    if (!rollNo) return;
    fetch(`/api/academics/scorecard/${rollNo}`)
      .then(res => res.json())
      .then(d => setData(d))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [rollNo]);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Academic Marks...</div>;
  }

  const marks = data?.marks || [];
  const aktu = data?.aktuOverview;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Top AKTU One View Direct Access Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, #102660 0%, #1A3B8B 70%, #2A4FA8 100%)',
        color: '#FFFFFF',
        padding: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <Globe size={32} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-orange" style={{ fontSize: '0.72rem' }}>
                DIRECT ONLINE GATEWAY
              </span>
              <span style={{ fontSize: '0.8rem', opacity: 0.85 }}>aktu.ac.in Verified</span>
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
              AKTU One View Official Result System
            </h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.9, maxWidth: '640px' }}>
              Directly query semester-wise UT & SGPA transcript from the official Dr. A.P.J. Abdul Kalam Technical University One View database using your roll number and date of birth.
            </p>
          </div>
        </div>

        <button 
          onClick={() => setShowAktuModal(true)}
          className="btn-orange"
          style={{ padding: '0.8rem 1.4rem', fontSize: '0.9rem', fontWeight: 700 }}
        >
          <ExternalLink size={18} />
          <span>Open AKTU One View</span>
        </button>
      </div>

      {/* College Examination Marks (Sessional /30 & PUT /70) */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Semester Sessional & PUT Examination Breakdown
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Official continuous evaluation metrics for B.Tech CSE (Section: CSE-3A) • 3rd Semester
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className={`badge ${data?.isLocked ? 'badge-success' : 'badge-warning'}`}>
              {data?.isLocked ? <CheckCircle size={13} /> : <Clock size={13} />}
              {data?.isLocked ? 'Locked by HOD for Controller of Exams' : 'Under Department Review'}
            </span>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Subject Code</th>
                <th style={{ padding: '0.75rem 1rem' }}>Subject Name</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Sessional Exam (Max 30)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Pre-University Test (PUT) (Max 70)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Attendance Factor (Max 5)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Calculated Internal (Max 20)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>HOD Verification</th>
              </tr>
            </thead>
            <tbody>
              {marks.map(m => (
                <tr key={m.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: 'var(--srgi-navy)' }}>{m.subjectCode}</td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{m.subjectName}</td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontWeight: 700, color: 'var(--srgi-navy)' }}>
                    {m.sessional} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/ 30</span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontWeight: 700, color: 'var(--srgi-orange)' }}>
                    {m.put} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/ 70</span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontWeight: 600 }}>
                    {m.attendanceScore} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/ 5</span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      color: '#059669',
                      padding: '0.3rem 0.6rem',
                      borderRadius: '6px',
                      fontWeight: 800,
                      fontSize: '0.9rem'
                    }}>
                      {m.internalMarks} / 20
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span className="badge badge-success" style={{ fontSize: '0.72rem' }}>
                      {m.status || 'Verified'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formula Explanatory Footnote */}
        <div style={{
          marginTop: '1.25rem',
          backgroundColor: 'var(--bg-subtle)',
          padding: '0.85rem 1rem',
          borderRadius: '8px',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Sparkles size={16} color="var(--srgi-navy)" />
          <span>
            <strong>AKTU Internal Assessment Norms:</strong> Internal Marks out of 20 = (Sessional / 30 &times; 10) + (PUT / 70 &times; 5) + (Attendance Score out of 5). Verified by HOD before university lock.
          </span>
        </div>
      </div>

      {/* AKTU One View Modal */}
      {showAktuModal && (
        <AktuOneViewModal 
          defaultRollNo={rollNo}
          defaultDob="2003-04-15"
          onClose={() => setShowAktuModal(false)}
        />
      )}
    </div>
  );
};
