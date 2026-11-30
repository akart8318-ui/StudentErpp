import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Building2, 
  Users, 
  CreditCard, 
  Award, 
  Calendar, 
  Clock, 
  CheckCircle, 
  ShieldCheck, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Radio,
  Sparkles
} from 'lucide-react';

import { FinancialAudit } from './FinancialAudit';
import { LeaveApprovals } from './LeaveApprovals';
import { MarksVerificationDesk } from './MarksVerificationDesk';
import { TimetableManager } from './TimetableManager';

export const HodDashboard = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const [hodOverview, setHodOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/hod/overview')
      .then(res => res.json())
      .then(d => setHodOverview(d))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const tabs = [
    { id: 'overview', label: 'Executive Dashboard', icon: Building2 },
    { id: 'finance', label: 'Financial Ledger Audit', icon: CreditCard },
    { id: 'leaves', label: 'Leave Sanction Queue', icon: Calendar },
    { id: 'verification', label: 'Marks Verification & Lock', icon: Award },
    { id: 'timetable', label: 'Dynamic Timetable Manager', icon: Clock }
  ];

  const ov = hodOverview || {
    department: "Computer Science & Engineering",
    hodName: "Dr. R. K. Sharma",
    facultyCount: 24,
    enrolledStudents: 380,
    averageAttendanceRate: "84.2%",
    sessionsDeliveredToday: 18,
    pendingLeaveRequests: 1,
    marksLockedStatus: "Audit Verified",
    totalFeeCollectionRate: "82.4%"
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Navigation Sub-Menu Bar */}
      <div style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: '14px',
        padding: '0.4rem',
        display: 'flex',
        gap: '0.35rem',
        overflowX: 'auto',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
      }}>
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.55rem 1rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isActive ? 'var(--srgi-navy)' : 'transparent',
                color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                fontSize: '0.82rem',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              <Icon size={16} color={isActive ? 'var(--srgi-orange)' : 'currentColor'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-portal Views */}
      {activeTab === 'finance' && (
        <FinancialAudit />
      )}

      {activeTab === 'leaves' && (
        <LeaveApprovals />
      )}

      {activeTab === 'verification' && (
        <MarksVerificationDesk />
      )}

      {activeTab === 'timetable' && (
        <TimetableManager />
      )}

      {/* Default Overview Tab: Executive Dashboard */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Executive Overview Banner */}
          <div className="srgi-card" style={{
            background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
            padding: '1.75rem',
            position: 'relative'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                <img 
                  src={user?.avatar} 
                  alt={user?.name} 
                  style={{ 
                    width: '68px', 
                    height: '68px', 
                    borderRadius: '50%', 
                    objectFit: 'cover', 
                    border: '3px solid var(--srgi-orange)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }} 
                />
                <div>
                  <span className="badge badge-orange" style={{ marginBottom: '0.35rem' }}>
                    Executive Administration Suite
                  </span>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {user?.name}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--srgi-navy)', fontWeight: 700 }}>
                    {user?.designation} • {user?.department}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => setActiveTab('verification')} className="btn-orange" style={{ fontSize: '0.82rem' }}>
                  <Award size={15} /> Marks Verification & Lock
                </button>
                <button onClick={() => setActiveTab('timetable')} className="btn-primary" style={{ fontSize: '0.82rem' }}>
                  <Clock size={15} /> Timetable & Substitution
                </button>
              </div>
            </div>

            {/* Department Operational Metrics (4 High-level Pillars) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem'
            }}>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Department Teaching Faculty</span>
                <strong style={{ fontSize: '1.6rem', color: 'var(--srgi-navy)' }}>{ov.facultyCount} Professors</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Total Enrolled Students</span>
                <strong style={{ fontSize: '1.6rem', color: 'var(--srgi-navy)' }}>{ov.enrolledStudents} Students</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#059669', display: 'block' }}>Average Attendance Ratio</span>
                <strong style={{ fontSize: '1.6rem', color: '#059669' }}>{ov.averageAttendanceRate}</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--srgi-orange)', display: 'block' }}>Sessions Delivered Today</span>
                <strong style={{ fontSize: '1.6rem', color: 'var(--srgi-orange)' }}>{ov.sessionsDeliveredToday} Lectures</strong>
              </div>
            </div>
          </div>

          {/* Quick Service Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            
            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('finance')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ backgroundColor: 'rgba(26,59,139,0.12)', color: 'var(--srgi-navy)', padding: '0.65rem', borderRadius: '10px' }}>
                  <CreditCard size={22} />
                </div>
                <span className="badge badge-success">82.1% Collected</span>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Financial Ledger Audit
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Audit tuition fees, transport accounts, and pending dues across sections
              </p>
              <span className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                View Audit Register <ArrowRight size={13} />
              </span>
            </div>

            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('leaves')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ backgroundColor: 'rgba(232,80,29,0.12)', color: 'var(--srgi-orange)', padding: '0.65rem', borderRadius: '10px' }}>
                  <Calendar size={22} />
                </div>
                <span className="badge badge-warning">{ov.pendingLeaveRequests} Pending</span>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Leave Sanction Queue
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Review and sanction faculty & coordinator leave applications
              </p>
              <span className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                Open Sanction Desk <ArrowRight size={13} />
              </span>
            </div>

            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('verification')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ backgroundColor: 'rgba(16,185,129,0.12)', color: 'var(--srgi-emerald)', padding: '0.65rem', borderRadius: '10px' }}>
                  <Award size={22} />
                </div>
                <span className="badge badge-navy">COE Controller Desk</span>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Marks Verification & Lock
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Audit Sessional/PUT scores and freeze official internal marks for AKTU submission
              </p>
              <span className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                Verify & Lock Scores <ArrowRight size={13} />
              </span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
