import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Calendar, 
  CheckCircle, 
  Sparkles,
  X
} from 'lucide-react';

export const FacultyDirectory = ({ studentName, rollNo }) => {
  const [facultyList, setFacultyList] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingProf, setBookingProf] = useState(null);
  const [aptDate, setAptDate] = useState('2026-10-30');
  const [aptTime, setAptTime] = useState('03:30 PM - 03:50 PM');
  const [aptPurpose, setAptPurpose] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [successNotice, setSuccessNotice] = useState('');

  const loadData = async () => {
    try {
      const res = await fetch('/api/faculty-directory');
      if (res.ok) {
        const d = await res.json();
        setFacultyList(d.faculty || []);
        setAppointments(d.appointments || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setIsBooking(true);

    try {
      const res = await fetch('/api/faculty-directory/book-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: studentName || "Student",
          rollNo: rollNo || "",
          facultyName: bookingProf.name,
          date: aptDate,
          timeSlot: aptTime,
          purpose: aptPurpose,
          cabin: bookingProf.cabin
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessNotice(`Cabin appointment scheduled with ${bookingProf.name} on ${aptDate} (${bookingProf.cabin}).`);
        setBookingProf(null);
        setAptPurpose('');
        loadData();
        setTimeout(() => setSuccessNotice(''), 6000);
      }
    } catch (err) {
      alert('Error booking appointment');
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Faculty Directory...</div>;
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
            <Users size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Faculty & Staff Directory
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Official professor contact cards, designated cabin allocations, and 1-on-1 consultation scheduling
          </p>
        </div>

        <span className="badge badge-navy">Department of CSE</span>
      </div>

      {successNotice && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          color: '#059669',
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          fontSize: '0.85rem',
          fontWeight: 600
        }}>
          <CheckCircle size={18} />
          <span>{successNotice}</span>
        </div>
      )}

      {/* Faculty Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {facultyList.map(prof => (
          <div 
            key={prof.id}
            className="srgi-card srgi-card-hover"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderTop: '4px solid var(--srgi-navy)'
            }}
          >
            <div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img 
                  src={prof.avatar} 
                  alt={prof.name} 
                  style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }}
                />
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {prof.name}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--srgi-orange)', fontWeight: 600 }}>
                    {prof.designation}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {prof.department}
                  </p>
                </div>
              </div>

              <div style={{
                backgroundColor: 'var(--bg-subtle)',
                padding: '0.85rem',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                fontSize: '0.78rem',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-main)' }}>
                  <MapPin size={14} color="var(--srgi-rose)" />
                  <span>Cabin: <strong>{prof.cabin}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-main)' }}>
                  <Clock size={14} color="var(--srgi-navy)" />
                  <span>Office Hours: <strong>{prof.officeHours}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                  <Mail size={14} />
                  <span>{prof.email}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setBookingProf(prof)}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}
            >
              <Calendar size={14} /> Book Cabin Consultation
            </button>
          </div>
        ))}
      </div>

      {/* Book Cabin Appointment Modal */}
      {bookingProf && (
        <div className="modal-backdrop" onClick={() => setBookingProf(null)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '460px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={20} color="var(--srgi-navy)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                  Book 1-on-1 Consultation
                </h3>
              </div>
              <button onClick={() => setBookingProf(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Meeting with <strong>{bookingProf.name}</strong> ({bookingProf.cabin})
            </p>

            <form onSubmit={handleBookAppointment} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Select Date:
                  </label>
                  <input 
                    type="date"
                    required
                    value={aptDate}
                    onChange={(e) => setAptDate(e.target.value)}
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
                    Time Slot:
                  </label>
                  <select
                    value={aptTime}
                    onChange={(e) => setAptTime(e.target.value)}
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
                    <option value="03:00 PM - 03:20 PM">03:00 PM - 03:20 PM</option>
                    <option value="03:30 PM - 03:50 PM">03:30 PM - 03:50 PM</option>
                    <option value="04:00 PM - 04:20 PM">04:00 PM - 04:20 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Purpose of Meeting:
                </label>
                <textarea 
                  rows={3}
                  required
                  value={aptPurpose}
                  onChange={(e) => setAptPurpose(e.target.value)}
                  placeholder="e.g. End-sem research project review or doubt clearance..."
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
                <button type="button" className="btn-outline" onClick={() => setBookingProf(null)}>
                  Cancel
                </button>
                <button type="submit" disabled={isBooking} className="btn-primary">
                  {isBooking ? 'Confirming...' : 'Confirm Cabin Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
