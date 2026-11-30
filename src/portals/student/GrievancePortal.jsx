import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Plus, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  MessageSquare, 
  ChevronRight,
  X
} from 'lucide-react';

export const GrievancePortal = ({ studentName, rollNo }) => {
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLodgeModal, setShowLodgeModal] = useState(false);
  const [category, setCategory] = useState('Academic');
  const [priority, setPriority] = useState('Medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadGrievances = async () => {
    try {
      const res = await fetch('/api/grievances');
      if (res.ok) {
        const d = await res.json();
        setGrievances(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGrievances();
  }, []);

  const handleLodgeTicket = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/grievances/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          priority,
          subject,
          description,
          studentName: studentName || "Student",
          rollNo: rollNo || ""
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowLodgeModal(false);
        setSubject('');
        setDescription('');
        loadGrievances();
      }
    } catch (err) {
      alert('Error submitting grievance');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Grievance Redressal Records...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="srgi-card" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <ShieldAlert size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Campus Complaints & Grievance Redressal Portal
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Lodge official tickets. Directly monitored and resolved by Academic Coordinators & Head of Department.
          </p>
        </div>

        <button 
          onClick={() => setShowLodgeModal(true)}
          className="btn-primary"
          style={{ padding: '0.65rem 1.25rem' }}
        >
          <Plus size={16} /> Lodge New Grievance Ticket
        </button>
      </div>

      {/* Grievance Tickets List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {grievances.map(tck => {
          const isResolved = tck.status === 'Resolved';
          const isInProgress = tck.status === 'In Progress';
          return (
            <div key={tck.id} className="srgi-card srgi-card-hover" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--srgi-navy)', fontFamily: 'monospace' }}>
                    #{tck.id}
                  </span>
                  <span className="badge badge-navy">{tck.category}</span>
                  <span className={`badge ${
                    tck.priority === 'High' ? 'badge-danger' : tck.priority === 'Medium' ? 'badge-warning' : 'badge-navy'
                  }`}>
                    {tck.priority} Priority
                  </span>
                </div>
                <span className={`badge ${isResolved ? 'badge-success' : isInProgress ? 'badge-warning' : 'badge-navy'}`}>
                  {isResolved ? <CheckCircle size={12} /> : <Clock size={12} />}
                  {tck.status}
                </span>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                {tck.subject}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1rem' }}>
                {tck.description}
              </p>

              {/* Coordinator Resolution Box */}
              {tck.coordinatorRemark && (
                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderLeft: '4px solid #10B981',
                  borderRadius: '0 8px 8px 0',
                  padding: '0.85rem 1rem',
                  marginTop: '0.75rem',
                  fontSize: '0.82rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontWeight: 700, marginBottom: '0.2rem' }}>
                    <MessageSquare size={14} />
                    <span>Coordinator Review & Resolution Remark:</span>
                  </div>
                  <p style={{ color: 'var(--text-main)' }}>
                    {tck.coordinatorRemark}
                  </p>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
                <span>Lodged by: {tck.studentName} ({tck.rollNo})</span>
                <span>Created: {new Date(tck.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lodge Ticket Modal */}
      {showLodgeModal && (
        <div className="modal-backdrop" onClick={() => setShowLodgeModal(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '480px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldAlert size={22} color="var(--srgi-navy)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Lodge Grievance</h3>
              </div>
              <button onClick={() => setShowLodgeModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleLodgeTicket} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Category:
                  </label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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
                    <option value="Academic">Academic</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Hostel/Mess">Hostel/Mess</option>
                    <option value="Transport">Transport</option>
                    <option value="Discipline/Harassment">Discipline / Anti-Ragging</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Priority:
                  </label>
                  <select 
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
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
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High (Urgent)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Issue Subject:
                </label>
                <input 
                  type="text" 
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Projector cable damaged in LT-201"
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

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Detailed Description:
                </label>
                <textarea 
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide precise details, room number, or incident timing..."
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
                <button type="button" className="btn-outline" onClick={() => setShowLodgeModal(false)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Registering...' : 'Lodge Grievance Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
