import React, { useState, useEffect } from 'react';
import { 
  CalendarDays, 
  Clock, 
  MapPin, 
  UserCheck, 
  AlertTriangle, 
  Save, 
  Radio, 
  BellRing,
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';

export const TimetableManager = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSlot, setEditingSlot] = useState(null);
  
  // Edit form states
  const [subject, setSubject] = useState('');
  const [faculty, setFaculty] = useState('');
  const [room, setRoom] = useState('');
  const [isSubstituted, setIsSubstituted] = useState(false);
  const [substituteFaculty, setSubstituteFaculty] = useState('');
  const [shiftReason, setShiftReason] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [successBroadcast, setSuccessBroadcast] = useState('');

  const loadTimetable = async () => {
    try {
      const res = await fetch('/api/timetable');
      if (res.ok) {
        const d = await res.json();
        setTimetable(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTimetable();
  }, []);

  const openSlotEditor = (slot) => {
    setEditingSlot(slot);
    setSubject(slot.subject);
    setFaculty(slot.faculty);
    setRoom(slot.room);
    setIsSubstituted(slot.isSubstituted || false);
    setSubstituteFaculty(slot.substituteFaculty || 'Dr. S. K. Singh');
    setShiftReason('Instructor duty leave / venue optimization');
  };

  const handleSaveAndBroadcast = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessBroadcast('');

    try {
      const res = await fetch('/api/timetable/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          periodId: editingSlot.id,
          subject,
          faculty,
          room,
          isSubstituted,
          substituteFaculty: isSubstituted ? substituteFaculty : null,
          shiftReason
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessBroadcast(`Slot ${editingSlot.title} updated! Instant alert broadcasted to enrolled students and notice ticker.`);
        setEditingSlot(null);
        loadTimetable();
        setTimeout(() => setSuccessBroadcast(''), 6000);
      }
    } catch (err) {
      alert('Error updating slot');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Timetable Manager...</div>;
  }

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
            <CalendarDays size={24} color="var(--srgi-orange)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Dynamic Timetable & Faculty Substitution Manager
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Re-allocate slots, assign substitute professors for on-leave staff, and shift venues with automated student notification dispatch
          </p>
        </div>

        <span className="badge badge-orange" style={{ padding: '0.4rem 0.85rem' }}>
          HOD Executive Authority
        </span>
      </div>

      {successBroadcast && (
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
          <span>{successBroadcast}</span>
        </div>
      )}

      {/* Timetable Slots Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {timetable.filter(s => s.type !== 'break').map(slot => {
          const isSub = slot.isSubstituted;
          return (
            <div 
              key={slot.id}
              className="srgi-card srgi-card-hover"
              style={{
                display: 'grid',
                gridTemplateColumns: '180px 1fr auto',
                gap: '1.5rem',
                alignItems: 'center',
                padding: '1.25rem 1.5rem',
                borderLeft: isSub ? '5px solid var(--srgi-orange)' : '5px solid var(--srgi-navy)'
              }}
            >
              <div>
                <span className="badge badge-navy" style={{ marginBottom: '0.25rem' }}>
                  {slot.title}
                </span>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {slot.periodTime}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--srgi-orange)', fontFamily: 'monospace' }}>
                    {slot.code}
                  </span>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {slot.subject}
                  </h4>
                  {isSub && (
                    <span className="badge badge-orange" style={{ fontSize: '0.7rem' }}>
                      <AlertTriangle size={12} /> Substitute Active: {slot.substituteFaculty}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <div>Assigned: <strong>{slot.faculty}</strong></div>
                  <div>Room / Venue: <strong style={{ color: 'var(--srgi-navy)' }}>{slot.room}</strong></div>
                </div>
              </div>

              <div>
                <button
                  onClick={() => openSlotEditor(slot)}
                  className="btn-primary"
                  style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                >
                  Edit / Assign Substitute
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slot Modification & Instant Broadcast Modal */}
      {editingSlot && (
        <div className="modal-backdrop" onClick={() => setEditingSlot(null)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '480px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={20} color="var(--srgi-orange)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                  Modify {editingSlot.title} ({editingSlot.periodTime})
                </h3>
              </div>
              <button onClick={() => setEditingSlot(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAndBroadcast} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Subject Name:
                </label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Primary Faculty:
                  </label>
                  <input 
                    type="text" 
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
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
                    Classroom / Lab Venue:
                  </label>
                  <input 
                    type="text" 
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    placeholder="e.g. LT-201 or AI/ML Lab 3"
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

              {/* Substitute Faculty Toggle */}
              <div style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <input 
                    type="checkbox"
                    id="subCheck"
                    checked={isSubstituted}
                    onChange={(e) => setIsSubstituted(e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="subCheck" style={{ fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer' }}>
                    Assign On-the-Fly Substitute Faculty (For Leave-Taking Professor)
                  </label>
                </div>

                {isSubstituted && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                      Substitute Faculty Member:
                    </label>
                    <select
                      value={substituteFaculty}
                      onChange={(e) => setSubstituteFaculty(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.55rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-main)',
                        fontSize: '0.82rem'
                      }}
                    >
                      <option value="Dr. S. K. Singh">Dr. S. K. Singh (Associate Professor)</option>
                      <option value="Prof. Rajesh Tiwari">Prof. Rajesh Tiwari (Assistant Professor)</option>
                      <option value="Dr. Meenakshi Rai">Dr. Meenakshi Rai (Assistant Professor)</option>
                      <option value="Prof. Neha Gupta">Prof. Neha Gupta (Coordinator)</option>
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Reason for Shift / Announcement Notice:
                </label>
                <input 
                  type="text" 
                  value={shiftReason}
                  onChange={(e) => setShiftReason(e.target.value)}
                  placeholder="e.g. Annual Symposium setup in LT-201. Shifted to Seminar Hall."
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

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setEditingSlot(null)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSaving} className="btn-orange">
                  <Radio size={16} />
                  <span>{isSaving ? 'Broadcasting...' : 'Apply & Broadcast Student Alert'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
