import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Check, 
  X, 
  Clock, 
  User, 
  CheckCircle, 
  XCircle, 
  FileText,
  AlertCircle
} from 'lucide-react';

export const LeaveApprovals = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [remarkInput, setRemarkInput] = useState({});
  const [processingId, setProcessingId] = useState(null);

  const loadLeaves = async () => {
    try {
      const res = await fetch('/api/leaves');
      if (res.ok) {
        const d = await res.json();
        setLeaves(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaves();
  }, []);

  const handleReviewLeave = async (id, action) => {
    setProcessingId(id);
    const hodRemarks = remarkInput[id] || (action === 'Approved' ? 'Sanctioned by Head of Department.' : 'Leave denied due to essential exam duties.');

    try {
      const res = await fetch(`/api/leaves/${id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, hodRemarks })
      });
      const data = await res.json();
      if (data.success) {
        loadLeaves();
      }
    } catch (err) {
      alert('Error updating leave');
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Leave Approvals Queue...</div>;
  }

  const pendingList = leaves.filter(l => l.status === 'Pending');
  const pastList = leaves.filter(l => l.status !== 'Pending');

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
              Faculty & Coordinator Leave Sanction Desk
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Review, sanction, and dispatch official leave endorsements across all departmental teaching staff
          </p>
        </div>

        <span className="badge badge-orange">
          {pendingList.length} Awaiting Executive Decision
        </span>
      </div>

      {/* Pending Queue */}
      <div>
        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
          Pending Applications ({pendingList.length})
        </h4>

        {pendingList.length === 0 ? (
          <div className="srgi-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            All faculty & coordinator leave applications have been reviewed!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {pendingList.map(lv => (
              <div 
                key={lv.id}
                className="srgi-card"
                style={{ borderLeft: '4px solid var(--srgi-orange)', padding: '1.5rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span className="badge badge-navy">{lv.leaveType}</span>
                    <span className={`badge ${lv.role === 'coordinator' ? 'badge-orange' : 'badge-success'}`}>
                      {lv.role.toUpperCase()}
                    </span>
                    <strong style={{ fontSize: '0.95rem' }}>
                      {lv.startDate} to {lv.endDate} ({lv.daysCount} Day)
                    </strong>
                  </div>
                  <span className="badge badge-warning">Awaiting HOD Sanction</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                  <User size={15} color="var(--srgi-navy)" />
                  <span>Applicant: <strong>{lv.applicantName}</strong> ({lv.department})</span>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  Justification: {lv.reason}
                </p>

                {/* HOD Action Box */}
                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'center'
                }}>
                  <div style={{ flex: 1 }}>
                    <input 
                      type="text"
                      placeholder="Add official HOD remarks or substitution instructions..."
                      value={remarkInput[lv.id] || ''}
                      onChange={(e) => setRemarkInput({ ...remarkInput, [lv.id]: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.55rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-main)',
                        fontSize: '0.82rem'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      disabled={processingId === lv.id}
                      onClick={() => handleReviewLeave(lv.id, 'Rejected')}
                      className="btn-danger"
                      style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
                    >
                      <X size={14} /> Reject
                    </button>
                    <button
                      disabled={processingId === lv.id}
                      onClick={() => handleReviewLeave(lv.id, 'Approved')}
                      className="btn-success"
                      style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                    >
                      <Check size={14} /> Approve Leave
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Decision History */}
      <div className="srgi-card">
        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
          Sanctioned Leave History
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {pastList.map(l => (
            <div 
              key={l.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: '8px',
                fontSize: '0.82rem'
              }}
            >
              <div>
                <strong>{l.applicantName}</strong> — {l.leaveType} ({l.startDate} to {l.endDate})
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  HOD Remark: {l.hodRemarks}
                </div>
              </div>
              <span className={`badge ${l.status === 'Approved' ? 'badge-success' : 'badge-danger'}`}>
                {l.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
