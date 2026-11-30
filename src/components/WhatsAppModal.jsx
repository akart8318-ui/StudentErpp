import React from 'react';
import { MessageSquare, Send, X, ExternalLink, CheckCircle } from 'lucide-react';

export const WhatsAppModal = ({ alertData, onClose }) => {
  if (!alertData) return null;

  const phone = alertData.guardianPhone || alertData.phone || "+91 83185 05249";
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = alertData.messagePreview || `SRGI EduPort Alert: Student ${alertData.studentName || 'Student'} (Roll: ${alertData.rollNo || '2404850100002'}) was marked ABSENT for ${alertData.subject || 'Lecture'} on ${alertData.date || 'Today'} at SRGI. Minimum 75% attendance is required for AKTU exams.`;
  const deepLink = alertData.whatsappDeepLink || `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: '480px', padding: '1.75rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              color: '#10B981',
              padding: '0.65rem',
              borderRadius: '10px'
            }}>
              <MessageSquare size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Instant WhatsApp Dispatch</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Automated Absent Notification Engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '1rem',
          marginBottom: '1.25rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Recipient Contact:</span>
            <span style={{ fontWeight: 600 }}>{phone} (Guardian)</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Subject / Period:</span>
            <span style={{ fontWeight: 600 }}>{alertData.subject} ({alertData.period})</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Trigger Date:</span>
            <span style={{ fontWeight: 600 }}>{alertData.date}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Dispatch Status:</span>
            <span className="badge badge-success">Automated Dispatch Active</span>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
            Official WhatsApp Message Content:
          </label>
          <div style={{
            backgroundColor: '#075E54',
            color: '#FFFFFF',
            borderRadius: '10px',
            padding: '1rem',
            fontSize: '0.85rem',
            lineHeight: '1.5',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)'
          }}>
            {message}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={onClose}
          >
            Close
          </button>
          <a
            href={deepLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-success"
            style={{ textDecoration: 'none' }}
          >
            <Send size={16} /> Open in WhatsApp <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
