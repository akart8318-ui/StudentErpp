import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  GraduationCap, 
  Calendar, 
  CreditCard, 
  UtensilsCrossed, 
  FolderLock, 
  BookOpen, 
  FileEdit, 
  ShieldAlert, 
  Users, 
  Award, 
  BellRing, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight,
  Sparkles,
  ChevronRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../components/SocialIcons';

import { AttendanceSystem } from './AttendanceSystem';
import { AcademicsScorecard } from './AcademicsScorecard';
import { FeesLedger } from './FeesLedger';
import { CafeteriaBooking } from './CafeteriaBooking';
import { DigitalVault } from './DigitalVault';
import { TimetableView } from './TimetableView';
import { StudentBlogs } from './StudentBlogs';
import { GrievancePortal } from './GrievancePortal';
import { AlumniNetwork } from './AlumniNetwork';
import { UpskillingHub } from './UpskillingHub';
import { NoticeBoard } from './NoticeBoard';
import { FacultyDirectory } from './FacultyDirectory';

export const StudentDashboard = ({ activeTab, setActiveTab, onTriggerWhatsApp }) => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.rollNo) return;
    setLoading(true);
    fetch(`/api/student/dashboard/${user.rollNo}`)
      .then(res => res.json())
      .then(d => setDashboardData(d))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [user?.rollNo]);

  // Tab definitions
  const tabs = [
    { id: 'overview', label: 'Overview', icon: GraduationCap },
    { id: 'attendance', label: 'Attendance', icon: CheckCircle },
    { id: 'scorecard', label: 'Scorecard & AKTU', icon: BookOpen },
    { id: 'fees', label: 'Fee Ledger', icon: CreditCard },
    { id: 'canteen', label: 'Cafeteria Pre-Booking', icon: UtensilsCrossed },
    { id: 'vault', label: 'Documents Vault', icon: FolderLock },
    { id: 'timetable', label: 'Timetable (09:00-04:30)', icon: Clock },
    { id: 'blogs', label: 'Technical Blogs', icon: FileEdit },
    { id: 'grievance', label: 'Grievance Desk', icon: ShieldAlert },
    { id: 'alumni', label: 'Alumni Network', icon: Users },
    { id: 'upskilling', label: 'Certifications', icon: Award },
    { id: 'notices', label: 'Notice Board', icon: BellRing },
    { id: 'faculty', label: 'Faculty Directory', icon: Users }
  ];

  const profile = dashboardData?.profile || user;
  const attendance = dashboardData?.attendance || { overallPercentage: 83.43, attendedLectures: 151, totalLectures: 181 };
  const exam = dashboardData?.examSummary || { avgSessional: '26.5 / 30', avgPut: '61.2 / 70', aktuSgpa: '8.65' };
  const fee = dashboardData?.feeSummary || { totalPending: 55000, nextDueDate: '15 Nov 2026' };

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
                padding: '0.55rem 0.9rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isActive ? 'var(--srgi-navy)' : 'transparent',
                color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                fontSize: '0.8rem',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              <Icon size={15} color={isActive ? 'var(--srgi-orange)' : 'currentColor'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Conditional View Rendering based on activeTab */}
      {activeTab === 'attendance' && (
        <AttendanceSystem rollNo={profile?.rollNo} onTriggerWhatsApp={onTriggerWhatsApp} />
      )}

      {activeTab === 'scorecard' && (
        <AcademicsScorecard rollNo={profile?.rollNo} />
      )}

      {activeTab === 'fees' && (
        <FeesLedger rollNo={profile?.rollNo} />
      )}

      {activeTab === 'canteen' && (
        <CafeteriaBooking studentName={profile?.name} rollNo={profile?.rollNo} />
      )}

      {activeTab === 'vault' && (
        <DigitalVault rollNo={profile?.rollNo} studentName={profile?.name} />
      )}

      {activeTab === 'timetable' && (
        <TimetableView />
      )}

      {activeTab === 'blogs' && (
        <StudentBlogs authorName={profile?.name} authorRoll={profile?.rollNo} />
      )}

      {activeTab === 'grievance' && (
        <GrievancePortal studentName={profile?.name} rollNo={profile?.rollNo} />
      )}

      {activeTab === 'alumni' && (
        <AlumniNetwork studentName={profile?.name} rollNo={profile?.rollNo} />
      )}

      {activeTab === 'upskilling' && (
        <UpskillingHub studentId={profile?.id} studentName={profile?.name} rollNo={profile?.rollNo} />
      )}

      {activeTab === 'notices' && (
        <NoticeBoard />
      )}

      {activeTab === 'faculty' && (
        <FacultyDirectory studentName={profile?.name} rollNo={profile?.rollNo} />
      )}

      {/* Default Overview Tab: Full Comprehensive Dashboard */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Top Row: Profile Card & High-level Attendance Overview */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1.2fr) minmax(280px, 1fr)', gap: '1.5rem' }}>
            
            {/* Student Profile Card */}
            <div className="srgi-card" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '140px',
                height: '140px',
                background: 'radial-gradient(circle, rgba(232,80,29,0.08) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img 
                      src={profile?.avatar} 
                      alt={profile?.name} 
                      style={{ 
                        width: '64px', 
                        height: '64px', 
                        borderRadius: '50%', 
                        objectFit: 'cover', 
                        border: '3px solid var(--srgi-navy)',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                      }} 
                    />
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
                        {profile?.name}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.15rem' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--srgi-orange)', fontFamily: 'monospace' }}>
                          {profile?.rollNo}
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>•</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                          {profile?.section}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="badge badge-navy">B.Tech CSE</span>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '0.6rem',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '0.75rem',
                  fontSize: '0.8rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>Program & Branch:</span>
                    <strong style={{ color: 'var(--text-main)' }}>{profile?.course} — {profile?.branch}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.72rem' }}>Academic Term:</span>
                    <strong style={{ color: 'var(--text-main)' }}>{profile?.semester} ({profile?.batch})</strong>
                  </div>
                </div>
              </div>

              {/* Quick Social & Portfolio Links */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '0.75rem'
              }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a 
                    href={profile?.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                  >
                    <GithubIcon size={14} /> GitHub
                  </a>
                  <a 
                    href={profile?.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', color: '#0A66C2' }}
                  >
                    <LinkedinIcon size={14} /> LinkedIn
                  </a>
                </div>

                <button 
                  onClick={() => setActiveTab('scorecard')}
                  className="btn-primary"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}
                >
                  View Transcript <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {/* High-Level Attendance Gauge Overview Card */}
            <div className="srgi-card" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Statutory Attendance Gauge
                  </h4>
                  <span className={`badge ${attendance.overallPercentage >= 75 ? 'badge-success' : 'badge-danger'}`}>
                    {attendance.overallPercentage >= 75 ? 'Eligible (>75%)' : 'Shortage Alert'}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1rem' }}>
                  <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 900,
                    color: attendance.overallPercentage >= 75 ? 'var(--srgi-emerald)' : 'var(--srgi-rose)',
                    lineHeight: 1
                  }}>
                    {attendance.overallPercentage}%
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {attendance.attendedLectures} / {attendance.totalLectures} Classes
                    </span>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      AKTU 75% Examination Attendance Threshold Compliant
                    </p>
                  </div>
                </div>

                {/* Visual Progress Bar */}
                <div style={{
                  width: '100%',
                  height: '10px',
                  backgroundColor: 'var(--border-color)',
                  borderRadius: '9999px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <div style={{
                    width: `${attendance.overallPercentage}%`,
                    height: '100%',
                    backgroundColor: attendance.overallPercentage >= 75 ? 'var(--srgi-emerald)' : 'var(--srgi-rose)',
                    borderRadius: '9999px'
                  }} />
                  {/* 75% Threshold Marker Line */}
                  <div style={{
                    position: 'absolute',
                    left: '75%',
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    backgroundColor: 'var(--srgi-orange)'
                  }} title="75% Mandatory Line" />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '1rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Deep-linked WhatsApp alerts active
                </span>
                <button 
                  onClick={() => setActiveTab('attendance')}
                  className="btn-outline"
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                >
                  Full Log & PDF Report <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Middle Row: Sessional / PUT Summary & Fee Status Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            
            {/* Sessional Card */}
            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('scorecard')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span className="badge badge-navy">Sessional Exams</span>
                <Sparkles size={16} color="var(--srgi-navy)" />
              </div>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--srgi-navy)' }}>
                {exam.avgSessional}
              </span>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Continuous assessment average across 6 subjects
              </p>
            </div>

            {/* PUT Card */}
            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('scorecard')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span className="badge badge-orange">Pre-University Test</span>
                <TrendingUp size={16} color="var(--srgi-orange)" />
              </div>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--srgi-orange)' }}>
                {exam.avgPut}
              </span>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                PUT preparatory exam score (Max 70 Marks)
              </p>
            </div>

            {/* AKTU One View SGPA Card */}
            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('scorecard')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span className="badge badge-success">AKTU SGPA</span>
                <BookOpen size={16} color="var(--srgi-emerald)" />
              </div>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--srgi-emerald)' }}>
                {exam.aktuSgpa} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ 10.0</span>
              </span>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Official AKTU One View transcript score
              </p>
            </div>

            {/* Fee Ledger Summary Card */}
            <div className="srgi-card srgi-card-hover" onClick={() => setActiveTab('fees')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span className={`badge ${fee.totalPending === 0 ? 'badge-success' : 'badge-danger'}`}>
                  {fee.totalPending === 0 ? 'All Cleared' : 'Pending Dues'}
                </span>
                <CreditCard size={16} color="var(--srgi-navy)" />
              </div>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: fee.totalPending === 0 ? '#059669' : '#DC2626' }}>
                ₹{fee.totalPending.toLocaleString('en-IN')}
              </span>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Next due: {fee.nextDueDate} • Instant UPI clearing
              </p>
            </div>
          </div>

          {/* Quick Service Redirect Cards */}
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
              Quick Campus Services
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              
              <div 
                className="srgi-card srgi-card-hover" 
                onClick={() => setActiveTab('canteen')}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '1rem' }}
              >
                <div style={{ backgroundColor: 'rgba(232,80,29,0.12)', color: 'var(--srgi-orange)', padding: '0.65rem', borderRadius: '10px' }}>
                  <UtensilsCrossed size={20} />
                </div>
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Canteen Pre-Booking</h5>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Token & table reservation</p>
                </div>
              </div>

              <div 
                className="srgi-card srgi-card-hover" 
                onClick={() => setActiveTab('vault')}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '1rem' }}
              >
                <div style={{ backgroundColor: 'rgba(26,59,139,0.12)', color: 'var(--srgi-navy)', padding: '0.65rem', borderRadius: '10px' }}>
                  <FolderLock size={20} />
                </div>
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Documents Vault</h5>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Marksheet & admit cards</p>
                </div>
              </div>

              <div 
                className="srgi-card srgi-card-hover" 
                onClick={() => setActiveTab('timetable')}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '1rem' }}
              >
                <div style={{ backgroundColor: 'rgba(16,185,129,0.12)', color: 'var(--srgi-emerald)', padding: '0.65rem', borderRadius: '10px' }}>
                  <Clock size={20} />
                </div>
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Campus Timetable</h5>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>09:00 AM – 04:30 PM</p>
                </div>
              </div>

              <div 
                className="srgi-card srgi-card-hover" 
                onClick={() => setActiveTab('grievance')}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '1rem' }}
              >
                <div style={{ backgroundColor: 'rgba(245,158,11,0.12)', color: 'var(--srgi-gold)', padding: '0.65rem', borderRadius: '10px' }}>
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Complaints Portal</h5>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Track TCK tickets</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};
