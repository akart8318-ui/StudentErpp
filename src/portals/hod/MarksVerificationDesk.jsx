import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Lock, 
  Unlock, 
  CheckCircle, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles,
  Download
} from 'lucide-react';

export const MarksVerificationDesk = () => {
  const [marks, setMarks] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedRoll, setSelectedRoll] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [actionNotice, setActionNotice] = useState('');

  const loadData = async (targetRoll) => {
    try {
      const usersRes = await fetch('/api/users?role=student');
      let currentRoll = targetRoll || selectedRoll;
      if (usersRes.ok) {
        const uList = await usersRes.json();
        setStudents(uList);
        if (!currentRoll && uList.length > 0) {
          currentRoll = uList[0].rollNo;
          setSelectedRoll(currentRoll);
        }
      }

      if (currentRoll) {
        const scoreRes = await fetch(`/api/academics/scorecard/${currentRoll}`);
        if (scoreRes.ok) {
          const d = await scoreRes.json();
          setMarks(d.marks || []);
          setIsLocked(d.isLocked || false);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(selectedRoll);
  }, [selectedRoll]);

  const handleToggleLock = async (targetLockState) => {
    setProcessing(true);
    setActionNotice('');

    try {
      const res = await fetch('/api/hod/marks/lock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lockAction: targetLockState })
      });
      const data = await res.json();
      if (data.success) {
        setIsLocked(data.isLocked);
        setActionNotice(data.message);
        loadData();
        setTimeout(() => setActionNotice(''), 6000);
      }
    } catch (err) {
      alert('Error changing lock state');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Marks Verification Desk...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner & Lock Action */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Award size={24} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Examination Marks Verification & Formal Locking Desk
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Authority to verify Sessional (/30) and PUT (/70) scores, calculate internal 20 Marks, and freeze data for University COE
          </p>
        </div>

        <div>
          {isLocked ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="badge badge-success" style={{ padding: '0.5rem 0.85rem', fontSize: '0.82rem' }}>
                <ShieldCheck size={16} /> Locked & Transmitted to COE
              </span>
              <button
                disabled={processing}
                onClick={() => handleToggleLock(false)}
                className="btn-outline"
                style={{ fontSize: '0.8rem' }}
              >
                <Unlock size={14} /> Unlock for Coordinator Edits
              </button>
            </div>
          ) : (
            <button
              disabled={processing}
              onClick={() => handleToggleLock(true)}
              className="btn-orange"
              style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem', fontWeight: 700 }}
            >
              <Lock size={16} /> Verify & Lock Marks for AKTU
            </button>
          )}
        </div>
      </div>

      {actionNotice && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          backgroundColor: isLocked ? 'rgba(16, 185, 129, 0.12)' : 'rgba(245, 158, 11, 0.12)',
          color: isLocked ? '#059669' : '#D97706',
          padding: '1rem',
          borderRadius: '10px',
          fontSize: '0.88rem',
          fontWeight: 700
        }}>
          <CheckCircle size={20} />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Internal Marks Formula Explanatory Header */}
      <div className="srgi-card" style={{
        backgroundColor: 'var(--bg-subtle)',
        border: '1px solid var(--border-color)',
        padding: '1rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <Sparkles size={20} color="var(--srgi-navy)" />
        <div style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
          <strong>Statutory University Normalization Formula (Max 20 Marks):</strong><br />
          Internal Marks = (Sessional / 30 &times; 10) + (Pre-University Test / 70 &times; 5) + (Continuous Attendance Score / 5) = <strong>20 Marks</strong>
        </div>
      </div>

      {/* Verified Marks Register Table */}
      <div className="srgi-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Candidate Continuous Evaluation Scores
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              B.Tech Computer Science & Engineering (Section: CSE-3A) • 3rd Semester
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)' }}>
              Select Student:
            </label>
            <select
              value={selectedRoll}
              onChange={(e) => setSelectedRoll(e.target.value)}
              style={{
                padding: '0.45rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-main)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              {students.map(s => (
                <option key={s.id} value={s.rollNo}>
                  {s.rollNo} - {s.name}
                </option>
              ))}
            </select>

            <button onClick={() => window.print()} className="btn-outline" style={{ fontSize: '0.78rem' }}>
              <Download size={14} /> Export COE Report
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Subject Code</th>
                <th style={{ padding: '0.75rem 1rem' }}>Subject Name</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Sessional (30)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>PUT Exam (70)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Attendance (5)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Internal / 20</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Executive Status</th>
              </tr>
            </thead>
            <tbody>
              {marks.map(m => (
                <tr key={m.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 700, fontFamily: 'monospace', color: 'var(--srgi-navy)' }}>
                    {m.subjectCode}
                  </td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{m.subjectName}</td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontWeight: 700 }}>{m.sessional} / 30</td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontWeight: 700 }}>{m.put} / 70</td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>{m.attendanceScore} / 5</td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      color: '#059669',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      fontWeight: 800,
                      fontSize: '0.95rem'
                    }}>
                      {m.internalMarks} / 20
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span className={`badge ${isLocked ? 'badge-success' : 'badge-warning'}`}>
                      {isLocked ? 'Locked for COE' : 'Audit Verified'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
