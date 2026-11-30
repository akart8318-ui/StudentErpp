import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Check, 
  X as XIcon, 
  Clock, 
  Save, 
  MessageSquare, 
  CheckCircle2, 
  AlertTriangle,
  Sparkles,
  Send
} from 'lucide-react';

export const AttendanceEngine = ({ onOpenWhatsAppAlert }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('Period 1 (09:00 - 10:00 AM)');
  const [selectedSubject, setSelectedSubject] = useState('Data Structures & Algorithms (KCS-301)');
  const [selectedRoom, setSelectedRoom] = useState('LT-201');
  const [rosterAttendance, setRosterAttendance] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastDispatchedAlerts, setLastDispatchedAlerts] = useState([]);
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch enrolled students
  useEffect(() => {
    fetch('/api/users?role=student')
      .then(res => res.json())
      .then(list => {
        setStudents(list);
        // Default everyone to 'Present'
        const initial = {};
        list.forEach(s => { initial[s.id] = 'Present'; });
        setRosterAttendance(initial);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const setStudentStatus = (studentId, status) => {
    setRosterAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const setAllStatus = (status) => {
    const updated = {};
    students.forEach(s => { updated[s.id] = status; });
    setRosterAttendance(updated);
  };

  const presentCount = Object.values(rosterAttendance).filter(st => st === 'Present').length;
  const absentCount = Object.values(rosterAttendance).filter(st => st === 'Absent').length;
  const leaveCount = Object.values(rosterAttendance).filter(st => st === 'Leave').length;

  const handleSubmitAttendance = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg('');

    const records = students.map(s => ({
      studentId: s.id,
      rollNo: s.rollNo,
      studentName: s.name,
      status: rosterAttendance[s.id] || 'Present',
      phone: s.phone,
      guardianPhone: s.guardianPhone
    }));

    try {
      const res = await fetch('/api/attendance/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          period: selectedPeriod,
          subject: selectedSubject,
          room: selectedRoom,
          date: new Date().toISOString().split('T')[0],
          records
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(`Attendance successfully recorded! ${absentCount} automated WhatsApp dispatch alerts queued.`);
        setLastDispatchedAlerts(data.dispatchedAlerts || []);
      }
    } catch (err) {
      alert('Error recording attendance');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Student Enrollment Roster...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Session Controls & Live Headcount Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <Users size={22} color="var(--srgi-navy)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                Class Attendance Marking Engine
              </h3>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              3-State roster toggle with instantaneous parent WhatsApp absent dispatch alerts
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button 
              type="button" 
              onClick={() => setAllStatus('Present')}
              className="btn-outline"
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.8rem' }}
            >
              Mark All Present
            </button>
            <button 
              type="button" 
              onClick={() => setAllStatus('Absent')}
              className="btn-outline"
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.8rem', color: 'var(--srgi-rose)' }}
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {/* Period & Venue Selection */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Assigned Period:
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            >
              <option value="Period 1 (09:00 - 10:00 AM)">Period 1 (09:00 - 10:00 AM)</option>
              <option value="Period 2 (10:00 - 11:00 AM)">Period 2 (10:00 - 11:00 AM)</option>
              <option value="Period 3 (11:10 AM - 12:05 PM)">Period 3 (11:10 AM - 12:05 PM)</option>
              <option value="Period 4 (12:05 - 01:00 PM)">Period 4 (12:05 - 01:00 PM)</option>
              <option value="Period 5 (01:50 - 02:40 PM)">Period 5 (01:50 - 02:40 PM)</option>
              <option value="Period 6 (02:50 - 03:40 PM)">Period 6 (02:50 - 03:40 PM)</option>
              <option value="Period 7 (03:40 - 04:30 PM)">Period 7 (03:40 - 04:30 PM)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Subject Code & Name:
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            >
              <option value="Data Structures & Algorithms (KCS-301)">Data Structures & Algorithms (KCS-301)</option>
              <option value="Computer Organization & Architecture (KCS-302)">Computer Organization & Architecture (KCS-302)</option>
              <option value="Discrete Structures & Graph Theory (KCS-303)">Discrete Structures & Graph Theory (KCS-303)</option>
              <option value="Technical Communication (BAS-301)">Technical Communication (BAS-301)</option>
              <option value="Data Structures Lab (KCS-351)">Data Structures Lab (KCS-351)</option>
              <option value="Computer Organization Lab (KCS-352)">Computer Organization Lab (KCS-352)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Classroom / Laboratory:
            </label>
            <input 
              type="text"
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            />
          </div>
        </div>

        {/* Real-Time Live Headcount Summary Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          backgroundColor: 'var(--bg-surface)',
          padding: '1rem',
          borderRadius: '10px',
          border: '1px solid var(--border-color)',
          textAlign: 'center'
        }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Total Enrolled</span>
            <strong style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{students.length}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: '#059669', display: 'block' }}>Live Present</span>
            <strong style={{ fontSize: '1.25rem', color: '#059669' }}>{presentCount}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: '#DC2626', display: 'block' }}>Live Absent</span>
            <strong style={{ fontSize: '1.25rem', color: '#DC2626' }}>{absentCount}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: '#D97706', display: 'block' }}>On Leave</span>
            <strong style={{ fontSize: '1.25rem', color: '#D97706' }}>{leaveCount}</strong>
          </div>
        </div>
      </div>

      {successMsg && (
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
          <CheckCircle2 size={20} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Dispatched WhatsApp Alerts Notification Panel */}
      {lastDispatchedAlerts.length > 0 && (
        <div className="srgi-card" style={{ borderLeft: '4px solid #10B981', padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <MessageSquare size={18} color="#10B981" />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>
              Instant Absent WhatsApp Dispatches Generated ({lastDispatchedAlerts.length})
            </h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {lastDispatchedAlerts.map(alt => (
              <div key={alt.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: 'var(--bg-subtle)',
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                fontSize: '0.82rem'
              }}>
                <div>
                  <strong>{alt.studentName}</strong> (Roll: {alt.rollNo}) — Guardian: {alt.guardianPhone}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenWhatsAppAlert(alt)}
                  className="btn-success"
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                >
                  <Send size={13} /> Transmit WhatsApp Alert
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Roster View with 3-State Toggles */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Enrolled Students Roster (CSE-3A) • 58 Students
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Click to toggle attendance status for each candidate
            </p>
          </div>
          <button 
            disabled={isSubmitting}
            onClick={handleSubmitAttendance} 
            className="btn-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem' }}
          >
            <Save size={16} /> {isSubmitting ? 'Recording...' : 'Submit & Broadcast Absent Alerts'}
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Roll Number</th>
                <th style={{ padding: '0.75rem 1rem' }}>Student Name</th>
                <th style={{ padding: '0.75rem 1rem' }}>Section</th>
                <th style={{ padding: '0.75rem 1rem' }}>Guardian Contact</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Attendance Toggle (3-State)</th>
              </tr>
            </thead>
            <tbody>
              {students.map(std => {
                const currentStatus = rosterAttendance[std.id] || 'Present';
                return (
                  <tr key={std.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 700, fontFamily: 'monospace', color: 'var(--srgi-navy)' }}>
                      {std.rollNo}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <img 
                          src={std.avatar} 
                          alt={std.name} 
                          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} 
                        />
                        <span>{std.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>
                      {std.section || 'CSE-A'}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {std.guardianPhone || '+91 98765 01234'}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                      <div style={{
                        display: 'inline-flex',
                        backgroundColor: 'var(--bg-subtle)',
                        padding: '0.25rem',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                        gap: '0.35rem'
                      }}>
                        <button
                          type="button"
                          onClick={() => setStudentStatus(std.id, 'Present')}
                          style={{
                            padding: '0.35rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            backgroundColor: currentStatus === 'Present' ? '#10B981' : 'transparent',
                            color: currentStatus === 'Present' ? '#FFFFFF' : 'var(--text-muted)',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          onClick={() => setStudentStatus(std.id, 'Absent')}
                          style={{
                            padding: '0.35rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            backgroundColor: currentStatus === 'Absent' ? '#EF4444' : 'transparent',
                            color: currentStatus === 'Absent' ? '#FFFFFF' : 'var(--text-muted)',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          Absent
                        </button>
                        <button
                          type="button"
                          onClick={() => setStudentStatus(std.id, 'Leave')}
                          style={{
                            padding: '0.35rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            backgroundColor: currentStatus === 'Leave' ? '#F59E0B' : 'transparent',
                            color: currentStatus === 'Leave' ? '#FFFFFF' : 'var(--text-muted)',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          On Leave
                        </button>
                      </div>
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
