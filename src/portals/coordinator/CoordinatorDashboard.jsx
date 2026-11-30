import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  ClipboardCheck, 
  Users, 
  FileCheck, 
  Award, 
  ShieldAlert, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';

import { BlogModeration } from './BlogModeration';
import { MarksEntryPanel } from './MarksEntryPanel';
import { GrievanceResolution } from './GrievanceResolution';
import { CoordinatorLeave } from './CoordinatorLeave';

export const CoordinatorDashboard = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const [overviewData, setOverviewData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/coordinator/overview')
      .then(res => res.json())
      .then(d => setOverviewData(d))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const tabs = [
    { id: 'overview', label: 'Command Center', icon: ClipboardCheck },
    { id: 'blogs', label: 'Blog Moderation Desk', icon: FileCheck },
    { id: 'marks', label: 'Marks Entry Panel', icon: Award },
    { id: 'grievance', label: 'Grievance Resolution', icon: ShieldAlert },
    { id: 'leave', label: 'Coordinator Leave', icon: Calendar }
  ];

  const ov = overviewData || {
    section: "CSE-3A (3rd Semester)",
    totalEnrolled: 58,
    currentPresent: 50,
    currentAbsent: 6,
    onLeave: 2,
    attendanceRate: "86.2%",
    pendingGrievances: 1,
    pendingBlogs: 1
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
      {activeTab === 'blogs' && (
        <BlogModeration coordinatorName={user?.name} />
      )}

      {activeTab === 'marks' && (
        <MarksEntryPanel />
      )}

      {activeTab === 'grievance' && (
        <GrievanceResolution />
      )}

      {activeTab === 'leave' && (
        <CoordinatorLeave coordinatorId={user?.id} coordinatorName={user?.name} />
      )}

      {/* Default Overview Tab: Command Center */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Section Attendance Live Overview Banner */}
          <div className="srgi-card" style={{
            background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
            padding: '1.75rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-navy" style={{ marginBottom: '0.35rem' }}>
                  Coordinator Command Center
                </span>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  Section-Wide Attendance Live Tally — {ov.section}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Aggregated real-time turnout metrics for Section CSE-A & CSE-B
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '2.4rem', fontWeight: 900, color: '#059669', lineHeight: 1 }}>
                  {ov.attendanceRate}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
                  Section Turnout Ratio
                </span>
              </div>
            </div>

            {/* 4 Real-time Metric Tallies */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem'
            }}>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Total Enrolled Roster</span>
                <strong style={{ fontSize: '1.6rem', color: 'var(--srgi-navy)' }}>{ov.totalEnrolled}</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#059669', display: 'block' }}>Present Today</span>
                <strong style={{ fontSize: '1.6rem', color: '#059669' }}>{ov.currentPresent}</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#DC2626', display: 'block' }}>Absent Today</span>
                <strong style={{ fontSize: '1.6rem', color: '#DC2626' }}>{ov.currentAbsent}</strong>
              </div>
              <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#D97706', display: 'block' }}>Sanctioned Leave</span>
                <strong style={{ fontSize: '1.6rem', color: '#D97706' }}>{ov.onLeave}</strong>
              </div>
            </div>
          </div>

          {/* Action Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            
            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('blogs')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ backgroundColor: 'rgba(232,80,29,0.12)', color: 'var(--srgi-orange)', padding: '0.65rem', borderRadius: '10px' }}>
                  <FileCheck size={22} />
                </div>
                <span className="badge badge-warning">{ov.pendingBlogs} Pending</span>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Blog Verification Desk
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Review technical articles submitted by students before publication
              </p>
              <span className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                Moderate Queue <ArrowRight size={13} />
              </span>
            </div>

            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('marks')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ backgroundColor: 'rgba(26,59,139,0.12)', color: 'var(--srgi-navy)', padding: '0.65rem', borderRadius: '10px' }}>
                  <Award size={22} />
                </div>
                <span className="badge badge-navy">Examination Entry</span>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Sessional & PUT Marks Entry
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Input continuous assessment scores for roster synchronization with HOD
              </p>
              <span className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                Open Marks Register <ArrowRight size={13} />
              </span>
            </div>

            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('grievance')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ backgroundColor: 'rgba(245,158,11,0.12)', color: 'var(--srgi-gold)', padding: '0.65rem', borderRadius: '10px' }}>
                  <ShieldAlert size={22} />
                </div>
                <span className="badge badge-orange">{ov.pendingGrievances} Pending</span>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Grievance Resolution Desk
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Directly resolve student facility complaints and assign maintenance
              </p>
              <span className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                Review Complaints <ArrowRight size={13} />
              </span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
