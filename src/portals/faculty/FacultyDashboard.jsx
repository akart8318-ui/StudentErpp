import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Briefcase, 
  CheckCircle, 
  Users, 
  BookOpen, 
  ClipboardList, 
  Calendar, 
  Clock, 
  MapPin, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Award
} from 'lucide-react';

import { AttendanceEngine } from './AttendanceEngine';
import { AssignmentsPanel } from './AssignmentsPanel';
import { FacultyLogs } from './FacultyLogs';
import { FacultyLeave } from './FacultyLeave';

export const FacultyDashboard = ({ activeTab, setActiveTab, onOpenWhatsAppAlert }) => {
  const { user } = useAuth();

  const tabs = [
    { id: 'overview', label: 'Faculty Overview', icon: Briefcase },
    { id: 'marking', label: 'Class Attendance Engine', icon: Users },
    { id: 'assignments', label: 'Assignments & Grading', icon: BookOpen },
    { id: 'logs', label: 'Delivery Logs', icon: ClipboardList },
    { id: 'leave', label: 'Leave Applications', icon: Calendar }
  ];

  // Today's assigned lectures for Dr. Amit Verma (CSE-3A)
  const todaysSchedule = [
    { period: 'Period 1 (09:00 - 10:00 AM)', subject: 'Data Structures & Algorithms', code: 'KCS-301', section: 'CSE-3A', room: 'LT-201', status: 'Delivered (52 Present / 6 Absent)' },
    { period: 'Period 5 (01:50 - 02:40 PM)', subject: 'Data Structures Lab', code: 'KCS-351', section: 'CSE-3A', room: 'AI/DSA Lab 2', status: 'Upcoming' },
    { period: 'Period 7 (03:40 - 04:30 PM)', subject: 'Technical Mentorship & Tutorial', code: 'KCS-352', section: 'Batch 1', room: 'Seminar Hall 1', status: 'Upcoming' }
  ];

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
      {activeTab === 'marking' && (
        <AttendanceEngine onOpenWhatsAppAlert={onOpenWhatsAppAlert} />
      )}

      {activeTab === 'assignments' && (
        <AssignmentsPanel facultyName={user?.name} />
      )}

      {activeTab === 'logs' && (
        <FacultyLogs facultyId={user?.id} />
      )}

      {activeTab === 'leave' && (
        <FacultyLeave applicantId={user?.id} applicantName={user?.name} role={user?.role} />
      )}

      {/* Default Focused Faculty Overview Dashboard */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Top Row: Faculty Profile Banner & Delivery Attendance Metric Gauge */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }}>
            
            {/* Faculty Information Card */}
            <div className="srgi-card" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
              position: 'relative'
            }}>
              <div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <img 
                    src={user?.avatar} 
                    alt={user?.name} 
                    style={{ 
                      width: '64px', 
                      height: '64px', 
                      borderRadius: '50%', 
                      objectFit: 'cover', 
                      border: '3px solid var(--srgi-emerald)',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                    }} 
                  />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {user?.name}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--srgi-orange)', fontWeight: 700 }}>
                      {user?.designation} • {user?.department}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                      ID: {user?.facultyId}
                    </span>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '0.75rem',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '0.85rem',
                  fontSize: '0.8rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>Designated Cabin:</span>
                    <strong>{user?.cabin || 'Block-B, Room 302'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>Official Office Hours:</span>
                    <strong>{user?.officeHours || 'Mon-Fri: 03:00 PM - 04:30 PM'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>Primary Assigned Subject:</span>
                    <strong style={{ color: 'var(--srgi-navy)' }}>{user?.assignedSubject || 'Machine Learning'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>Portal Authority:</span>
                    <strong style={{ color: '#059669' }}>Roster Attendance & Grading</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem' }}>
                <button 
                  onClick={() => setActiveTab('marking')}
                  className="btn-primary"
                  style={{ fontSize: '0.8rem' }}
                >
                  <Users size={14} /> Open Class Attendance Roster
                </button>
                <button 
                  onClick={() => setActiveTab('leave')}
                  className="btn-outline"
                  style={{ fontSize: '0.8rem' }}
                >
                  <Calendar size={14} /> Apply Leave
                </button>
              </div>
            </div>

            {/* Personal Lecture Delivery Metric Gauge */}
            <div className="srgi-card" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Curriculum Delivery Metrics
                  </h4>
                  <span className="badge badge-success">Top Faculty Tier</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1rem' }}>
                  <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 900,
                    color: '#059669',
                    lineHeight: 1
                  }}>
                    96.2%
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      84 / 87 Scheduled Lectures Delivered
                    </span>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Zero unexcused lecture cancellations for Spring 2026
                    </p>
                  </div>
                </div>

                <div style={{
                  width: '100%',
                  height: '10px',
                  backgroundColor: 'var(--border-color)',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: '96.2%',
                    height: '100%',
                    backgroundColor: '#10B981',
                    borderRadius: '9999px'
                  }} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '1rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Audit certified by HOD CSE
                </span>
                <button 
                  onClick={() => setActiveTab('logs')}
                  className="btn-outline"
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                >
                  Monthly Lecture Register <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Today's Assigned Classes Schedule */}
          <div className="srgi-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  Today's Assigned Academic Lectures
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Scheduled periods, allocated batches, and classroom locations
                </p>
              </div>
              <span className="badge badge-navy">Today • 3 Lectures</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {todaysSchedule.map((item, idx) => (
                <div 
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '10px',
                    padding: '1rem 1.25rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{
                      backgroundColor: 'rgba(26,59,139,0.1)',
                      color: 'var(--srgi-navy)',
                      padding: '0.5rem',
                      borderRadius: '8px'
                    }}>
                      <Clock size={20} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--srgi-orange)', fontFamily: 'monospace' }}>
                          {item.code}
                        </span>
                        <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                          {item.subject}
                        </h5>
                        <span className="badge badge-navy">{item.section}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        <span>{item.period}</span>
                        <span>•</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <MapPin size={13} color="var(--srgi-rose)" />
                          <span>Venue: <strong>{item.room}</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className={`badge ${item.status.includes('Delivered') ? 'badge-success' : 'badge-warning'}`}>
                      {item.status}
                    </span>
                    <button 
                      onClick={() => setActiveTab('marking')}
                      className="btn-primary"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                    >
                      Take Attendance
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
