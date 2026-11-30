import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Send, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Plus, 
  X, 
  FileText,
  ShieldCheck
} from 'lucide-react';

export const FacultyLeave = ({ applicantId, applicantName, role }) => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('2026-11-05');
  const [endDate, setEndDate] = useState('2026-11-06');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadLeaves = async () => {
    try {
      const res = await fetch('/api/leaves');
      if (res.ok) {
        const d = await res.json();
        // Filter by this applicant
        setLeaves(d.filter(l => l.applicantId === (applicantId || 'fac-1')));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaves();
  }, [applicantId]);

  const handleApplyLeave = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/leaves/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantId: applicantId || "fac-1",
          applicantName: applicantName || "Dr. Amit Verma",
          role: role || "faculty",
          department: "Computer Science & Engineering",
          leaveType,
          startDate,
          endDate,
          reason
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowApplyModal(false);
        setReason('');
        loadLeaves();
      }
    } catch (err) {
      alert('Error applying for leave');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Leave Applications...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Calendar size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Faculty Leave Application & Approval Tracker
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Applications are directly forwarded to the Executive HOD Approval Queue with automatic substitution routing
          </p>
        </div>

        <button 
          onClick={() => setShowApplyModal(true)}
          className="btn-primary"
          style={{ padding: '0.65rem 1.25rem' }}
        >
          <Plus size={16} /> Apply for New Leave
        </button>
      </div>

      {/* Leave Applications History */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {leaves.map(lv => {
          const isApproved = lv.status === 'Approved';
          const isPending = lv.status === 'Pending';
          return (
            <div key={lv.id} className="srgi-card srgi-card-hover" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className="badge badge-navy">{lv.leaveType}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    From: {lv.startDate} To: {lv.endDate}
                  </span>
                </div>
                <span className={`badge ${isApproved ? 'badge-success' : isPending ? 'badge-warning' : 'badge-danger'}`}>
                  {isApproved ? <CheckCircle size={12} /> : isPending ? <Clock size={12} /> : <XCircle size={12} />}
                  {lv.status}
                </span>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1rem' }}>
                Reason: {lv.reason}
              </p>

              {/* HOD Endorsement remarks */}
              {lv.hodRemarks && (
                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderLeft: `4px solid ${isApproved ? '#10B981' : '#EF4444'}`,
                  borderRadius: '0 8px 8px 0',
                  padding: '0.75rem 1rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-main)'
                }}>
                  <strong>HOD Decision Remark:</strong> {lv.hodRemarks}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
                <span>Applicant: {lv.applicantName} ({lv.department})</span>
                <span>Submitted: {new Date(lv.appliedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Apply Leave Modal */}
      {showApplyModal && (
        <div className="modal-backdrop" onClick={() => setShowApplyModal(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '460px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={20} color="var(--srgi-navy)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Apply for Leave</h3>
              </div>
              <button onClick={() => setShowApplyModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleApplyLeave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Leave Category:
                </label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                >
                  <option value="Casual Leave">Casual Leave (Personal / Family)</option>
                  <option value="Medical Leave">Medical Leave (Doctor Endorsement)</option>
                  <option value="Duty Leave (Conference)">Duty Leave (Conference / Workshop Presentation)</option>
                  <option value="Academic Examination Duty">Academic Examination Duty</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Start Date:
                  </label>
                  <input 
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    End Date:
                  </label>
                  <input 
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Justification / Conference Paper Title:
                </label>
                <textarea 
                  rows={3}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Provide conference details, medical reasons, or syllabus status..."
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    lineHeight: '1.4'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setShowApplyModal(false)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Routing...' : 'Submit to HOD Queue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
