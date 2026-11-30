import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  FileText, 
  Send, 
  MessageSquare, 
  Calendar, 
  BarChart2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { MonthlyReportModal } from './MonthlyReportModal';

export const AttendanceSystem = ({ rollNo, onTriggerWhatsApp }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [filterPeriod, setFilterPeriod] = useState('all');

  const loadAttendance = async () => {
    if (!rollNo) return;
    try {
      const res = await fetch(`/api/attendance/${rollNo}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (rollNo) {
      loadAttendance();
    }
  }, [rollNo]);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Attendance Records...</div>;
  }

  const overview = data?.overview || {
    overallPercentage: 83.43,
    attendedLectures: 151,
    totalLectures: 181,
    threshold: 75.0,
    subjects: []
  };

  const isSafe = overview.overallPercentage >= 75.0;

  // Circular gauge calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overview.overallPercentage / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Top Banner: Threshold Gauge & Monthly Report Action */}
      <div className="srgi-card" style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: '2rem',
        alignItems: 'center',
        padding: '1.75rem',
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)'
      }}>
        {/* Circular SVG Gauge */}
        <div style={{ position: 'relative', width: '150px', height: '150px' }}>
          <svg width="150" height="150" style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx="75"
              cy="75"
              r={radius}
              stroke="var(--border-color)"
              strokeWidth="12"
              fill="transparent"
            />
            <circle
              cx="75"
              cy="75"
              r={radius}
              stroke={isSafe ? 'var(--srgi-emerald)' : 'var(--srgi-rose)'}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              style={{ transition: 'stroke-dashoffset 0.8s ease' }}
            />
          </svg>
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>
              {overview.overallPercentage}%
            </span>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '0.2rem' }}>
              Cumulative
            </span>
          </div>
        </div>

        {/* Status Indicators & Alerts */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <span className={`badge ${isSafe ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.82rem', padding: '0.35rem 0.8rem' }}>
              {isSafe ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
              {isSafe ? 'Compliant with AKTU 75% Rule' : 'Attendance Shortage Risk'}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Mandatory Minimum: 75.0%
            </span>
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
            {overview.attendedLectures} Sessions Attended / {overview.totalLectures} Conducted
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: '1.5' }}>
            {isSafe 
              ? 'You are safely above the AKTU statutory requirement. Keep maintaining regular presence to preserve end-semester examination hall ticket eligibility.' 
              : 'Warning: Attendance is below 75%. Please attend upcoming classes immediately or consult your Academic Coordinator to prevent debarment.'}
          </p>
        </div>

        {/* Right CTA: Monthly PDF Report Export */}
        <div>
          <button 
            onClick={() => setShowReportModal(true)}
            className="btn-primary"
            style={{ padding: '0.75rem 1.25rem', whiteSpace: 'nowrap' }}
          >
            <FileText size={18} />
            <span>Generate Monthly PDF Report</span>
          </button>
        </div>
      </div>

      {/* Subject-Wise Attendance Progress Meters */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Subject-Wise Attendance Metrics
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Individual lecture delivery breakdown for 6th Semester CSE
            </p>
          </div>
          <span className="badge badge-navy">B.Tech VI-A</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
          {overview.subjects.map(sub => {
            const safe = sub.percentage >= 75.0;
            return (
              <div 
                key={sub.code}
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--srgi-navy)' }}>
                      {sub.code}
                    </span>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {sub.name}
                    </h4>
                  </div>
                  <span className={`badge ${safe ? 'badge-success' : 'badge-danger'}`}>
                    {sub.percentage}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: 'var(--border-color)',
                  borderRadius: '9999px',
                  overflow: 'hidden',
                  marginTop: '0.25rem'
                }}>
                  <div style={{
                    width: `${Math.min(100, sub.percentage)}%`,
                    height: '100%',
                    backgroundColor: safe ? 'var(--srgi-emerald)' : 'var(--srgi-rose)',
                    borderRadius: '9999px',
                    transition: 'width 0.5s ease'
                  }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  <span>{sub.attended} / {sub.total} Classes</span>
                  <span>{safe ? 'Threshold OK' : 'Shortage Warning (<75%)'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Lecture Attendance Log & Instant WhatsApp Dispatch Engine */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Daily Lecture Attendance Logs
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Real-time daily roster entries with instant WhatsApp dispatch alerts
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status Filter:</span>
            <select
              value={filterPeriod}
              onChange={(e) => setFilterPeriod(e.target.value)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-main)',
                fontSize: '0.8rem'
              }}
            >
              <option value="all">All Logs</option>
              <option value="Present">Present Only</option>
              <option value="Absent">Absent Only</option>
              <option value="Leave">Leave Only</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Date</th>
                <th style={{ padding: '0.75rem 1rem' }}>Period</th>
                <th style={{ padding: '0.75rem 1rem' }}>Subject</th>
                <th style={{ padding: '0.75rem 1rem' }}>Faculty</th>
                <th style={{ padding: '0.75rem 1rem' }}>Venue</th>
                <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>WhatsApp Alert Engine</th>
              </tr>
            </thead>
            <tbody>
              {data?.dailyLogs
                ?.filter(log => filterPeriod === 'all' || log.status === filterPeriod)
                .map(log => {
                  const isAbs = log.status === 'Absent';
                  return (
                    <tr key={log.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.15s ease' }}>
                      <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{log.date}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>{log.period}</td>
                      <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: 'var(--srgi-navy)' }}>{log.subject}</td>
                      <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{log.faculty}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>{log.room}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <span className={`badge ${
                          log.status === 'Present' ? 'badge-success' : log.status === 'Absent' ? 'badge-danger' : 'badge-warning'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                        {isAbs ? (
                          <button
                            onClick={() => onTriggerWhatsApp({
                              studentName: "Student",
                              rollNo: rollNo || "",
                              subject: log.subject,
                              period: log.period,
                              date: log.date
                            })}
                            className="btn-success"
                            style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                            title="Instant WhatsApp Dispatch"
                          >
                            <MessageSquare size={14} /> Send WhatsApp Alert
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            No alert required
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Report Printable Modal */}
      {showReportModal && (
        <MonthlyReportModal 
          rollNo={rollNo} 
          onClose={() => setShowReportModal(false)} 
        />
      )}
    </div>
  );
};
