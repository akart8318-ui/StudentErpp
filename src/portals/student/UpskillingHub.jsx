import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Award, 
  Calendar, 
  Users, 
  CheckCircle, 
  Ticket, 
  Laptop, 
  ExternalLink,
  X
} from 'lucide-react';

export const UpskillingHub = ({ studentId, studentName, rollNo }) => {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmedPass, setConfirmedPass] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetch('/api/upskilling');
      if (res.ok) {
        const d = await res.json();
        setCourses(d.courses || []);
        setEnrollments(d.enrollments || []);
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

  const handleRegisterCourse = async (course) => {
    setIsRegistering(true);
    try {
      const res = await fetch('/api/upskilling/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          studentId: studentId || "std-1",
          studentName: studentName || "Student",
          rollNo: rollNo || ""
        })
      });
      const data = await res.json();
      if (data.success) {
        setConfirmedPass({
          courseTitle: course.title,
          provider: course.provider,
          duration: course.duration,
          mode: course.mode,
          studentName: studentName || "Student",
          rollNo: rollNo || "",
          passId: `SRGI-PASS-${Math.floor(1000 + Math.random() * 9000)}`
        });
        loadData();
      }
    } catch (err) {
      alert('Registration error');
    } finally {
      setIsRegistering(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Course Upskilling Hub...</div>;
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
            <Award size={24} color="var(--srgi-orange)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
              SRGI Upskilling, Hackathons & Cloud Certifications
            </h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Institutional industry partnerships with AWS Academy, Google Cloud, and AICTE Hackathon cells
          </p>
        </div>

        <span className="badge badge-orange" style={{ padding: '0.4rem 0.85rem' }}>
          Free Campus Registration
        </span>
      </div>

      {/* Courses Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {courses.map(course => {
          const isEnrolled = enrollments.some(e => e.courseId === course.id);
          const isFull = course.enrolledCount >= course.maxSeats;

          return (
            <div 
              key={course.id}
              className="srgi-card srgi-card-hover"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.5rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span className="badge badge-navy">{course.level}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {course.duration}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  {course.title}
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--srgi-orange)', fontWeight: 700, marginBottom: '0.65rem' }}>
                  {course.provider}
                </p>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.45', marginBottom: '1.25rem' }}>
                  {course.description}
                </p>

                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  marginBottom: '1.25rem'
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Instructor:</span>
                    <strong style={{ color: 'var(--text-main)' }}>{course.instructor}</strong>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Venue / Mode:</span>
                    <strong style={{ color: 'var(--text-main)' }}>{course.mode}</strong>
                  </div>
                </div>

                {/* Seat Capacity Bar */}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Enrolled Students</span>
                    <strong>{course.enrolledCount} / {course.maxSeats} Seats</strong>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '6px',
                    backgroundColor: 'var(--border-color)',
                    borderRadius: '9999px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${(course.enrolledCount / course.maxSeats) * 100}%`,
                      height: '100%',
                      backgroundColor: isFull ? 'var(--srgi-rose)' : 'var(--srgi-emerald)',
                      borderRadius: '9999px'
                    }} />
                  </div>
                </div>
              </div>

              <div>
                {isEnrolled ? (
                  <button
                    disabled
                    className="btn-success"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <CheckCircle size={16} /> Seat Confirmed (Pass Active)
                  </button>
                ) : (
                  <button
                    disabled={isFull || isRegistering}
                    onClick={() => handleRegisterCourse(course)}
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <Ticket size={16} /> {isFull ? 'Batch Full' : '1-Click Free Registration'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirmed Registration Pass Modal */}
      {confirmedPass && (
        <div className="modal-backdrop" onClick={() => setConfirmedPass(null)}>
          <div 
            className="modal-content print-area" 
            style={{ maxWidth: '480px', padding: '2rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.75rem' }}>
              <button onClick={() => setConfirmedPass(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              border: '2px solid #1A3B8B',
              borderRadius: '12px',
              padding: '1.75rem',
              textAlign: 'center'
            }}>
              <span className="badge badge-success" style={{ marginBottom: '0.75rem' }}>
                ✔ REGISTRATION CONFIRMED
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#1A3B8B', marginBottom: '0.25rem' }}>
                {confirmedPass.courseTitle}
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '1.25rem' }}>
                {confirmedPass.provider}
              </p>

              <div style={{ backgroundColor: '#F8FAFC', padding: '1rem', borderRadius: '8px', border: '1px solid #E2E8F0', marginBottom: '1.25rem', fontSize: '0.82rem', textAlign: 'left', lineHeight: '1.6' }}>
                <div><strong>Digital Pass ID:</strong> <span style={{ fontFamily: 'monospace', color: '#E8501D', fontWeight: 800 }}>{confirmedPass.passId}</span></div>
                <div><strong>Student Name:</strong> {confirmedPass.studentName}</div>
                <div><strong>University Roll:</strong> {confirmedPass.rollNo}</div>
                <div><strong>Duration:</strong> {confirmedPass.duration}</div>
                <div><strong>Venue / Mode:</strong> {confirmedPass.mode}</div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                <button onClick={() => window.print()} className="btn-primary" style={{ fontSize: '0.8rem' }}>
                  Print Digital Pass
                </button>
                <button onClick={() => setConfirmedPass(null)} className="btn-outline" style={{ fontSize: '0.8rem' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
