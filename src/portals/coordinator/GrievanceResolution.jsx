import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  CheckCircle, 
  Clock, 
  MessageSquare, 
  Save, 
  Filter,
  Sparkles
} from 'lucide-react';

export const GrievanceResolution = () => {
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [remarksMap, setRemarksMap] = useState({});
  const [statusMap, setStatusMap] = useState({});
  const [savingId, setSavingId] = useState(null);

  const loadGrievances = async () => {
    try {
      const res = await fetch('/api/grievances');
      if (res.ok) {
        const d = await res.json();
        setGrievances(d);
        const rMap = {};
        const sMap = {};
        d.forEach(g => {
          rMap[g.id] = g.coordinatorRemark || '';
          sMap[g.id] = g.status || 'In Progress';
        });
        setRemarksMap(rMap);
        setStatusMap(sMap);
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

  const handleSaveResolution = async (ticketId) => {
    setSavingId(ticketId);
    try {
      const res = await fetch(`/api/grievances/${ticketId}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: statusMap[ticketId] || 'Resolved',
          coordinatorRemark: remarksMap[ticketId] || 'Inspected and resolved by Coordinator office.'
        })
      });
      const data = await res.json();
      if (data.success) {
        loadGrievances();
      }
    } catch (err) {
      alert('Error updating resolution');
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Department Grievance Queue...</div>;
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
            <ShieldAlert size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Coordinator Grievance Resolution Desk
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Investigate student complaints, delegate facility maintenance, and post official resolution remarks
          </p>
        </div>

        <span className="badge badge-orange">
          {grievances.filter(g => g.status !== 'Resolved').length} Active Tickets
        </span>
      </div>

      {/* Tickets Resolution Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {grievances.map(tck => {
          const isResolved = tck.status === 'Resolved';
          return (
            <div 
              key={tck.id}
              className="srgi-card"
              style={{
                borderLeft: `4px solid ${isResolved ? '#10B981' : 'var(--srgi-orange)'}`,
                padding: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 800, fontFamily: 'monospace', color: 'var(--srgi-navy)' }}>
                    #{tck.id}
                  </span>
                  <span className="badge badge-navy">{tck.category}</span>
                  <span className={`badge ${
                    tck.priority === 'High' ? 'badge-danger' : tck.priority === 'Medium' ? 'badge-warning' : 'badge-navy'
                  }`}>
                    {tck.priority} Priority
                  </span>
                </div>
                <span className={`badge ${isResolved ? 'badge-success' : 'badge-warning'}`}>
                  {isResolved ? <CheckCircle size={12} /> : <Clock size={12} />}
                  {tck.status}
                </span>
              </div>

              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                {tck.subject}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1rem' }}>
                {tck.description}
              </p>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Student: <strong>{tck.studentName}</strong> (Roll: {tck.rollNo}) • Date: {new Date(tck.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </div>

              {/* Resolution Action Area */}
              <div style={{
                backgroundColor: 'var(--bg-subtle)',
                padding: '1rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                display: 'grid',
                gridTemplateColumns: '200px 1fr auto',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                    Update Status:
                  </label>
                  <select
                    value={statusMap[tck.id] || tck.status}
                    onChange={(e) => setStatusMap({ ...statusMap, [tck.id]: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-main)',
                      fontSize: '0.82rem',
                      fontWeight: 600
                    }}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress (Maintenance Assigned)</option>
                    <option value="Resolved">Resolved & Closed</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                    Coordinator Resolution Remark:
                  </label>
                  <input 
                    type="text"
                    value={remarksMap[tck.id] || ''}
                    onChange={(e) => setRemarksMap({ ...remarksMap, [tck.id]: e.target.value })}
                    placeholder="e.g. Electrician assigned (Job #EL-104). Component repaired and verified."
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-main)',
                      fontSize: '0.82rem'
                    }}
                  />
                </div>

                <div style={{ alignSelf: 'flex-end' }}>
                  <button
                    disabled={savingId === tck.id}
                    onClick={() => handleSaveResolution(tck.id)}
                    className="btn-primary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                  >
                    <Save size={14} /> {savingId === tck.id ? 'Saving...' : 'Update Ticket'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
