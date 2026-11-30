import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Save, 
  CheckCircle, 
  Clock, 
  Sparkles, 
  AlertCircle,
  Lock,
  Search
} from 'lucide-react';

export const MarksEntryPanel = () => {
  const [marksList, setMarksList] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('KCS-301');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState('');

  const subjectList = [
    { code: 'KCS-301', name: 'Data Structures & Algorithms' },
    { code: 'KCS-302', name: 'Computer Organization & Architecture' },
    { code: 'KCS-303', name: 'Discrete Structures & Graph Theory' },
    { code: 'BAS-301', name: 'Technical Communication' },
    { code: 'KCS-351', name: 'Data Structures Lab' },
    { code: 'KCS-352', name: 'Computer Organization Lab' }
  ];

  const loadData = async () => {
    try {
      const [marksRes, usersRes] = await Promise.all([
        fetch(`/api/coordinator/marks?subjectCode=${selectedSubject}`),
        fetch('/api/users?role=student')
      ]);
      const marksJson = await marksRes.json();
      const usersJson = await usersRes.json();

      setStudents(usersJson);

      // Map students into editable marks list for the selected subject
      const mapped = usersJson.map(s => {
        const found = marksJson.marks?.find(m => m.rollNo === s.rollNo);
        return {
          id: found?.id || `mk-${s.id}-${selectedSubject}`,
          rollNo: s.rollNo,
          studentName: s.name,
          subjectCode: selectedSubject,
          subjectName: subjectList.find(sub => sub.code === selectedSubject)?.name,
          sessional: found ? found.sessional : 26,
          put: found ? found.put : 60,
          attendanceScore: found ? found.attendanceScore : 4.5,
          isLocked: found?.isLocked || false
        };
      });

      setMarksList(mapped);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedSubject]);

  const updateMarkValue = (rollNo, field, val) => {
    setMarksList(prev => prev.map(item => {
      if (item.rollNo === rollNo) {
        return { ...item, [field]: Number(val) };
      }
      return item;
    }));
  };

  const handleSaveMarks = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess('');

    try {
      const res = await fetch('/api/coordinator/marks/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ marksList })
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess('Marks successfully recorded and synchronized with HOD audit queue!');
        setTimeout(() => setSaveSuccess(''), 5000);
      }
    } catch (err) {
      alert('Error saving marks');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Examination Entry Desk...</div>;
  }

  const isLocked = marksList.some(m => m.isLocked);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Award size={22} color="var(--srgi-orange)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Section Marks Entry & Examination Portal
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Direct entry desk for Sessional (Max 30) & PUT (Max 70). Automatically computes internal continuous score (Max 20).
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className={`badge ${isLocked ? 'badge-success' : 'badge-warning'}`}>
            {isLocked ? <Lock size={12} /> : <Clock size={12} />}
            {isLocked ? 'Marks Locked by HOD' : 'Open for Coordinator Entry'}
          </span>
        </div>
      </div>

      {saveSuccess && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          color: '#059669',
          padding: '1rem',
          borderRadius: '10px',
          fontSize: '0.88rem',
          fontWeight: 700
        }}>
          <CheckCircle size={20} />
          <span>{saveSuccess}</span>
        </div>
      )}

      {/* Subject Filter & Save Action Bar */}
      <div className="srgi-card" style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Select Subject:</label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 600
            }}
          >
            {subjectList.map(sub => (
              <option key={sub.code} value={sub.code}>{sub.code} — {sub.name}</option>
            ))}
          </select>
        </div>

        <button
          disabled={isSaving || isLocked}
          onClick={handleSaveMarks}
          className="btn-primary"
          style={{ padding: '0.65rem 1.4rem' }}
        >
          <Save size={16} /> {isSaving ? 'Synchronizing...' : 'Save & Sync Marks'}
        </button>
      </div>

      {/* Marks Entry Table */}
      <div className="srgi-card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>University Roll No</th>
                <th style={{ padding: '0.75rem 1rem' }}>Student Name</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Sessional Exam (Max 30)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>PUT Exam (Max 70)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Attendance Factor (Max 5)</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Internal / 20 (Formula)</th>
              </tr>
            </thead>
            <tbody>
              {marksList.map(row => {
                const sessional = Number(row.sessional) || 0;
                const put = Number(row.put) || 0;
                const att = Number(row.attendanceScore) || 0;
                // AKTU 20 mark formula
                const internal = ((sessional / 30) * 10 + (put / 70) * 5 + att).toFixed(1);

                return (
                  <tr key={row.rollNo} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 700, fontFamily: 'monospace', color: 'var(--srgi-navy)' }}>
                      {row.rollNo}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>
                      {row.studentName}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                      <input 
                        type="number"
                        min="0"
                        max="30"
                        disabled={isLocked}
                        value={row.sessional}
                        onChange={(e) => updateMarkValue(row.rollNo, 'sessional', e.target.value)}
                        style={{
                          width: '72px',
                          textAlign: 'center',
                          padding: '0.4rem',
                          borderRadius: '6px',
                          border: '1px solid var(--border-color)',
                          backgroundColor: isLocked ? 'var(--bg-subtle)' : 'var(--bg-surface)',
                          fontWeight: 700,
                          color: 'var(--srgi-navy)'
                        }}
                      />
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                      <input 
                        type="number"
                        min="0"
                        max="70"
                        disabled={isLocked}
                        value={row.put}
                        onChange={(e) => updateMarkValue(row.rollNo, 'put', e.target.value)}
                        style={{
                          width: '72px',
                          textAlign: 'center',
                          padding: '0.4rem',
                          borderRadius: '6px',
                          border: '1px solid var(--border-color)',
                          backgroundColor: isLocked ? 'var(--bg-subtle)' : 'var(--bg-surface)',
                          fontWeight: 700,
                          color: 'var(--srgi-orange)'
                        }}
                      />
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                      <input 
                        type="number"
                        step="0.5"
                        min="0"
                        max="5"
                        disabled={isLocked}
                        value={row.attendanceScore}
                        onChange={(e) => updateMarkValue(row.rollNo, 'attendanceScore', e.target.value)}
                        style={{
                          width: '60px',
                          textAlign: 'center',
                          padding: '0.4rem',
                          borderRadius: '6px',
                          border: '1px solid var(--border-color)',
                          backgroundColor: isLocked ? 'var(--bg-subtle)' : 'var(--bg-surface)',
                          fontWeight: 600
                        }}
                      />
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                      <span style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.12)',
                        color: '#059669',
                        padding: '0.3rem 0.75rem',
                        borderRadius: '6px',
                        fontWeight: 800,
                        fontSize: '0.9rem'
                      }}>
                        {internal} / 20
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
