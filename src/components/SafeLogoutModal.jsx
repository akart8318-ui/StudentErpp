import React from 'react';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, LogOut, X } from 'lucide-react';

export const SafeLogoutModal = () => {
  const { showLogoutModal, closeLogoutModal, confirmLogout, user } = useAuth();

  if (!showLogoutModal) return null;

  return (
    <div className="modal-backdrop" onClick={closeLogoutModal}>
      <div 
        className="modal-content" 
        style={{ maxWidth: '440px', padding: '1.75rem' }} 
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              backgroundColor: 'rgba(232, 80, 29, 0.12)', 
              color: 'var(--srgi-orange)', 
              padding: '0.65rem', 
              borderRadius: '10px' 
            }}>
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Safe Sign-Out</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Session Protection System</p>
            </div>
          </div>
          <button 
            onClick={closeLogoutModal}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', marginBottom: '1.25rem', lineHeight: '1.6' }}>
          Are you sure you want to end your active session as <strong>{user?.name}</strong> ({user?.role?.toUpperCase()})? Any unsaved marks or form drafts will be discarded.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button 
            type="button" 
            className="btn-outline" 
            onClick={closeLogoutModal}
          >
            Stay Signed In
          </button>
          <button 
            type="button" 
            className="btn-danger" 
            onClick={confirmLogout}
          >
            <LogOut size={16} /> End Session
          </button>
        </div>
      </div>
    </div>
  );
};
