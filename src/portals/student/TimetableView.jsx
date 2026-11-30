import React, { useState, useEffect } from 'react';
import { 
  CalendarDays, 
  Clock, 
  MapPin, 
  UserCheck, 
  Coffee, 
  Utensils, 
  AlertCircle, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const TimetableView = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState('Wednesday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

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

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Campus Timetable...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Timetable Header & Day Selector */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <CalendarDays size={22} color="var(--srgi-navy)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                Official Campus Academic Timetable
              </h3>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Comprehensive 09:00 AM – 04:30 PM schedule covering 7 periods & institutional breaks
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span className="badge badge-navy">B.Tech VI-A</span>
            <span className="badge badge-orange">Main Academic Block</span>
          </div>
        </div>

        {/* Day Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {days.map(d => (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={selectedDay === d ? 'btn-primary' : 'btn-outline'}
              style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem', borderRadius: '9999px' }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Complete Periods & Breaks Timeline Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {timetable.map((slot) => {
          const isBreak = slot.type === 'break';
          const isSubstituted = slot.isSubstituted;

          if (isBreak) {
            return (
              <div
                key={slot.id}
                style={{
                  backgroundColor: slot.title.includes('Lunch') ? 'rgba(232, 80, 29, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                  border: `1px dashed ${slot.title.includes('Lunch') ? 'var(--srgi-orange)' : 'var(--srgi-gold)'}`,
                  borderRadius: '12px',
                  padding: '0.75rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    backgroundColor: slot.title.includes('Lunch') ? 'var(--srgi-orange)' : 'var(--srgi-gold)',
                    color: '#FFF',
                    padding: '0.45rem',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    {slot.title.includes('Lunch') ? <Utensils size={18} /> : <Coffee size={18} />}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {slot.title} ({slot.duration})
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {slot.subject} • Venue: {slot.room}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  <Clock size={15} color="var(--text-muted)" />
                  <span>{slot.periodTime}</span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={slot.id}
              className="srgi-card srgi-card-hover"
              style={{
                display: 'grid',
                gridTemplateColumns: '180px 1fr auto',
                gap: '1.25rem',
                alignItems: 'center',
                padding: '1.15rem 1.5rem',
                borderLeft: isSubstituted ? '4px solid var(--srgi-orange)' : '4px solid var(--srgi-navy)'
              }}
            >
              {/* Left: Time & Period Index */}
              <div>
                <span className="badge badge-navy" style={{ fontSize: '0.7rem', marginBottom: '0.25rem' }}>
                  {slot.title}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  <Clock size={14} color="var(--srgi-orange)" />
                  <span>{slot.periodTime}</span>
                </div>
              </div>

              {/* Center: Subject & Faculty Details */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--srgi-orange)', fontFamily: 'monospace' }}>
                    {slot.code}
                  </span>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {slot.subject}
                  </h4>
                  {isSubstituted && (
                    <span className="badge badge-orange" style={{ fontSize: '0.68rem' }}>
                      <AlertCircle size={12} /> Live Substitution
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <UserCheck size={14} color="var(--srgi-navy)" />
                    <span>
                      {isSubstituted 
                        ? <>Substitute: <strong style={{ color: 'var(--srgi-orange)' }}>{slot.substituteFaculty}</strong> (Prof on Leave)</>
                        : <>Faculty: <strong>{slot.faculty}</strong></>}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <MapPin size={14} color="var(--srgi-rose)" />
                    <span>Room: <strong>{slot.room}</strong></span>
                  </div>
                </div>
              </div>

              {/* Right: Status Pill */}
              <div>
                <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                  Scheduled
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
