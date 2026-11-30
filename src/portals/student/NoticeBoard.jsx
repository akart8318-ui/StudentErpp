import React, { useState, useEffect } from 'react';
import { 
  BellRing, 
  AlertTriangle, 
  Calendar, 
  Check, 
  Users, 
  Building, 
  Clock, 
  Sparkles,
  Share2
} from 'lucide-react';

export const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotices = async () => {
    try {
      const res = await fetch('/api/notices');
      if (res.ok) {
        const d = await res.json();
        setNotices(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotices();
  }, []);

  const handleToggleRsvp = async (id) => {
    try {
      await fetch(`/api/notices/${id}/rsvp`, { method: 'POST' });
      setNotices(prev => prev.map(n => {
        if (n.id === id) {
          const nextRsvp = !n.isRsvped;
          return {
            ...n,
            isRsvped: nextRsvp,
            rsvpCount: n.rsvpCount + (nextRsvp ? 1 : -1)
          };
        }
        return n;
      }));
    } catch (e) {}
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Campus Notice Board...</div>;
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
            <BellRing size={24} color="var(--srgi-orange)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Official Campus Notice Board & Circulars
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Urgent examination notifications, lecture relocations, and campus events issued by Directorate of Academics
          </p>
        </div>

        <span className="badge badge-navy">Live Circular Feed</span>
      </div>

      {/* Notices Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {notices.map(notice => {
          const isUrgent = notice.isUrgent;
          return (
            <div 
              key={notice.id}
              className="srgi-card srgi-card-hover"
              style={{
                borderLeft: isUrgent ? '5px solid var(--srgi-orange)' : '5px solid var(--srgi-navy)',
                padding: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className={`badge ${isUrgent ? 'badge-danger' : 'badge-navy'}`}>
                    {isUrgent && <AlertTriangle size={12} />}
                    {notice.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Published: {notice.date}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <Building size={14} />
                  <span>{notice.issuedBy}</span>
                </div>
              </div>

              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                {notice.title}
              </h4>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                {notice.content}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <Users size={15} color="var(--srgi-navy)" />
                  <span><strong>{notice.rsvpCount}</strong> Students Attending / Acknowledged</span>
                </div>

                <button
                  onClick={() => handleToggleRsvp(notice.id)}
                  className={notice.isRsvped ? 'btn-success' : 'btn-outline'}
                  style={{ padding: '0.45rem 0.95rem', fontSize: '0.8rem' }}
                >
                  <Check size={14} /> {notice.isRsvped ? 'RSVP Confirmed' : '1-Click RSVP Acknowledge'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
