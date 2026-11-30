import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Send, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Plus, 
  X, 
  FileText
} from 'lucide-react';

export const CoordinatorLeave = ({ coordinatorId, coordinatorName }) => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('2026-11-02');
  const [endDate, setEndDate] = useState('2026-11-02');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadLeaves = async () => {
    try {
      const res = await fetch('/api/leaves');
      if (res.ok) {
        const d = await res.json();
        setLeaves(d.filter(l => l.role === 'coordinator'));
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

  const handleApply = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/leaves/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantId: coordinatorId || "coord-1",
          applicantName: coordinatorName || "Prof. Neha Gupta",
          role: "coordinator",
          department: "Computer Science & Engineering",
          leaveType,
          startDate,
          endDate,
          reason
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        setReason('');
        loadLeaves();
      }
    } catch (err) {
      alert('Error submitting leave');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Administrative Leaves...</div>;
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
              Coordinator Administrative Leave Queue
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Submit administrative leaves directly for executive HOD sanction
          </p>
        </div>

        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary"
          style={{ padding: '0.65rem 1.25rem' }}
        >
          <Plus size={16} /> Apply for Administrative Leave
        </button>
      </div>

      {/* Leave List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {leaves.map(lv => {
          const isApproved = lv.status === 'Approved';
          const isPending = lv.status === 'Pending';
          return (
            <div key={lv.id} className="srgi-card srgi-card-hover" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className="badge badge-navy">{lv.leaveType}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                    Duration: {lv.startDate} to {lv.endDate}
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

              {lv.hodRemarks && (
                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderLeft: '4px solid #10B981',
                  borderRadius: '0 8px 8px 0',
                  padding: '0.75rem 1rem',
                  fontSize: '0.8rem'
                }}>
                  <strong>HOD Sanction Note:</strong> {lv.hodRemarks}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '440px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Apply Administrative Leave</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Leave Type:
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
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Special Duty Leave">Special Duty / University Coordination Leave</option>
                  <option value="Medical Leave">Medical Leave</option>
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
                  Reason:
                </label>
                <textarea 
                  rows={3}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Specify coordination handover and leave justification..."
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Submitting...' : 'Route to HOD'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
