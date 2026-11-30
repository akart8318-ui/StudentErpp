import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  GraduationCap, 
  Briefcase, 
  ClipboardCheck, 
  Building2, 
  Lock, 
  User, 
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';

export const LoginScreen = () => {
  const { login } = useAuth();
  
  const [selectedRole, setSelectedRole] = useState('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const roles = [
    { 
      id: 'student', 
      label: 'Student', 
      icon: GraduationCap, 
      idLabel: 'University Roll Number',
      placeholder: 'Enter 13-digit University Roll Number',
      passLabel: 'Password (Roll Number)',
      passPlaceholder: 'Enter Roll Number as Password',
      hint: 'Students of all sections can log in using their 13-digit University Roll Number as both ID and Password.'
    },
    { 
      id: 'faculty', 
      label: 'Faculty', 
      icon: Briefcase, 
      idLabel: 'Faculty Employee ID',
      placeholder: 'e.g. FAC-CSE-101 or FAC-SRGI-1042',
      passLabel: 'Faculty Security Password',
      passPlaceholder: 'Enter Faculty Password',
      hint: 'Faculty members of all engineering departments can log in using their college-issued Faculty ID and Password.'
    },
    { 
      id: 'coordinator', 
      label: 'Coordinator', 
      icon: ClipboardCheck, 
      idLabel: 'Coordinator ID',
      placeholder: 'e.g. COORD-CSE-201 or COORD-SRGI-2005',
      passLabel: 'Coordinator Security Password',
      passPlaceholder: 'Enter Coordinator Password',
      hint: 'Academic and examination coordinators can access their section moderation desks using their college credentials.'
    },
    { 
      id: 'hod', 
      label: 'HOD', 
      icon: Building2, 
      idLabel: 'HOD Executive ID',
      placeholder: 'e.g. HOD-CSE-001 or HOD-SRGI-001',
      passLabel: 'HOD Security Password',
      passPlaceholder: 'Enter HOD Password',
      hint: 'Heads of all departments (CSE, ME, CE, EE, ECE, IT) can log in using their official executive credentials.'
    }
  ];

  const currentRoleConfig = roles.find(r => r.id === selectedRole) || roles[0];

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    setIdentifier('');
    setPassword('');
    setErrorMsg('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setErrorMsg('Please enter both your ID and Password.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const result = await login(selectedRole, identifier.trim(), password.trim());
      if (!result?.success) {
        setErrorMsg(result?.message || 'Authentication failed. Please verify credentials.');
      }
    } catch (err) {
      setErrorMsg('Invalid credentials or network error.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Subtle Watermark Crest */}
      <div className="portal-watermark" aria-hidden="true" />

      {/* Decorative Brand Accent Background Gradient Orbs */}
      <div style={{
        position: 'absolute',
        top: '-15%',
        right: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(26,59,139,0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-15%',
        left: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232,80,29,0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        width: '100%',
        maxWidth: '520px',
        backgroundColor: 'var(--bg-surface-elevated)',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
        padding: '2.5rem 2.25rem',
        boxShadow: '0 20px 40px -10px rgba(26, 59, 139, 0.15)',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Header Branding */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <img 
            src="/srgi-logo.jpeg" 
            alt="SRGI Official Emblem" 
            style={{ 
              width: '72px', 
              height: '72px', 
              objectFit: 'contain', 
              borderRadius: '16px',
              border: '2px solid var(--border-color)',
              background: '#FFFFFF',
              boxShadow: '0 4px 14px rgba(26,59,139,0.12)',
              marginBottom: '0.85rem',
              padding: '4px'
            }} 
          />
          <h1 style={{ 
            fontSize: '1.85rem', 
            fontWeight: 800, 
            color: 'var(--srgi-navy)', 
            letterSpacing: '-0.02em',
            marginBottom: '0.25rem' 
          }}>
            EduPort <span style={{ color: 'var(--srgi-orange)' }}>ERP</span>
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            SR Group of Institutions • Official Unified Campus Portal
          </p>
        </div>

        {/* Role Selector Tabs (4 RBAC Roles) */}
        <div style={{ marginBottom: '1.75rem' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '0.78rem', 
            fontWeight: 700, 
            color: 'var(--text-muted)', 
            marginBottom: '0.5rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Select User Role
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.45rem',
            backgroundColor: 'var(--bg-subtle)',
            padding: '0.35rem',
            borderRadius: '12px',
            border: '1px solid var(--border-color)'
          }}>
            {roles.map(r => {
              const Icon = r.icon;
              const isActive = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleRoleChange(r.id)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.65rem 0.25rem',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                    color: isActive ? 'var(--srgi-navy)' : 'var(--text-muted)',
                    boxShadow: isActive ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.76rem'
                  }}
                >
                  <Icon size={18} color={isActive ? 'var(--srgi-orange)' : 'currentColor'} />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Contextual Hint Banner */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.6rem',
          backgroundColor: 'rgba(26, 59, 139, 0.05)',
          border: '1px solid rgba(26, 59, 139, 0.15)',
          padding: '0.75rem 0.9rem',
          borderRadius: '10px',
          marginBottom: '1.5rem',
          fontSize: '0.78rem',
          color: 'var(--text-main)',
          lineHeight: '1.45'
        }}>
          <Info size={16} color="var(--srgi-navy)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{currentRoleConfig.hint}</span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {errorMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              color: 'var(--srgi-rose)',
              padding: '0.85rem',
              borderRadius: '10px',
              fontSize: '0.82rem',
              fontWeight: 600
            }}>
              <ShieldAlert size={18} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
              {currentRoleConfig.idLabel}
            </label>
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}>
                <User size={18} />
              </div>
              <input 
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={currentRoleConfig.placeholder}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.85rem 0.75rem 2.75rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-main)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  fontFamily: selectedRole === 'student' ? 'monospace' : 'inherit'
                }}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {currentRoleConfig.passLabel}
              </label>
              {selectedRole === 'student' && (
                <span style={{ fontSize: '0.72rem', color: 'var(--srgi-orange)', fontWeight: 700 }}>
                  Default: Roll Number
                </span>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}>
                <Lock size={18} />
              </div>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={currentRoleConfig.passPlaceholder}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.85rem 0.75rem 2.75rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-main)',
                  fontSize: '0.9rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="btn-primary"
            style={{ 
              width: '100%', 
              justifyContent: 'center', 
              padding: '0.85rem',
              fontSize: '0.95rem',
              fontWeight: 700,
              marginTop: '0.5rem'
            }}
          >
            {isLoading ? 'Authenticating...' : `Sign In to ${currentRoleConfig.label} Portal`}
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Security & Verification Footer */}
        <div style={{ 
          marginTop: '1.75rem', 
          paddingTop: '1.25rem', 
          borderTop: '1px solid var(--border-color)',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: 'var(--text-muted)'
        }}>
          SRGI Secure ERP System • Affiliated to AKTU (College Code: 133)
        </div>
      </div>
    </div>
  );
};
