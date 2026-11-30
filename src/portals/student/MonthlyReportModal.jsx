import React, { useState, useEffect } from 'react';
import { Printer, Download, X, CheckCircle, ShieldCheck } from 'lucide-react';

export const MonthlyReportModal = ({ rollNo, onClose }) => {
  const [report, setReport] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('October 2026');

  useEffect(() => {
    if (!rollNo) return;
    fetch(`/api/attendance/report/${rollNo}?month=${encodeURIComponent(selectedMonth)}`)
      .then(res => res.json())
      .then(data => setReport(data))
      .catch(err => console.error(err));
  }, [rollNo, selectedMonth]);

  const handlePrint = () => {
    window.print();
  };

  if (!report) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-content modal-large print-area" 
        style={{ padding: '2rem' }} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls (Hidden in Print) */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Report Month:</span>
            <select 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            >
              <option value="October 2026">October 2026</option>
              <option value="September 2026">September 2026</option>
              <option value="August 2026">August 2026</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={handlePrint} className="btn-primary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}>
              <Printer size={15} /> Print / Save as PDF
            </button>
            <button onClick={onClose} className="btn-outline" style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}>
              <X size={15} /> Close
            </button>
          </div>
        </div>

        {/* Printable Official Monthly Report Document */}
        <div style={{
          backgroundColor: '#FFFFFF',
          color: '#1E293B',
          padding: '2.5rem',
          borderRadius: '12px',
          border: '2px solid #CBD5E1',
          position: 'relative'
        }}>
          {/* Document Watermark */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '320px',
            height: '320px',
            backgroundImage: "url('/srgi-logo.jpeg')",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'contain',
            opacity: 0.05,
            pointerEvents: 'none'
          }} />

          {/* Letterhead Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', borderBottom: '2px solid #1A3B8B', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
            <img src="/srgi-logo.jpeg" alt="SRGI Seal" style={{ width: '70px', height: '70px', objectFit: 'contain' }} />
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1A3B8B', textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
                {report.collegeName}
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
                {report.affiliation}
              </p>
              <p style={{ fontSize: '0.75rem', color: '#64748B' }}>
                Department of Computer Science & Engineering • Official Monthly Attendance Ledger
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ backgroundColor: '#1A3B8B', color: '#FFF', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>
                OFFICIAL RECORD
              </div>
              <p style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '0.25rem' }}>
                Date: {report.generatedAt}
              </p>
            </div>
          </div>

          {/* Candidate Profile Details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            backgroundColor: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '1.5rem',
            fontSize: '0.82rem'
          }}>
            <div>
              <span style={{ color: '#64748B', display: 'block' }}>Student Name:</span>
              <strong style={{ color: '#0F172A', fontSize: '0.9rem' }}>{report.student.name}</strong>
            </div>
            <div>
              <span style={{ color: '#64748B', display: 'block' }}>University Roll No:</span>
              <strong style={{ color: '#0F172A', fontSize: '0.9rem' }}>{report.student.rollNo}</strong>
            </div>
            <div>
              <span style={{ color: '#64748B', display: 'block' }}>Program & Branch:</span>
              <strong style={{ color: '#0F172A' }}>{report.student.course} ({report.student.branch})</strong>
            </div>
            <div>
              <span style={{ color: '#64748B', display: 'block' }}>Semester & Section:</span>
              <strong style={{ color: '#0F172A' }}>{report.student.semester} - {report.student.section}</strong>
            </div>
            <div>
              <span style={{ color: '#64748B', display: 'block' }}>Assessment Month:</span>
              <strong style={{ color: '#1A3B8B' }}>{report.reportMonth}</strong>
            </div>
            <div>
              <span style={{ color: '#64748B', display: 'block' }}>Mandatory Threshold:</span>
              <strong style={{ color: '#E8501D' }}>75.0% Minimum (AKTU Norms)</strong>
            </div>
          </div>

          {/* Subject-Wise Attendance Breakdown Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#1A3B8B', color: '#FFFFFF' }}>
                <th style={{ padding: '0.65rem', textAlign: 'left' }}>Subject Code</th>
                <th style={{ padding: '0.65rem', textAlign: 'left' }}>Subject Description</th>
                <th style={{ padding: '0.65rem', textAlign: 'center' }}>Attended</th>
                <th style={{ padding: '0.65rem', textAlign: 'center' }}>Total Held</th>
                <th style={{ padding: '0.65rem', textAlign: 'center' }}>Percentage</th>
                <th style={{ padding: '0.65rem', textAlign: 'center' }}>Eligibility</th>
              </tr>
            </thead>
            <tbody>
              {(report.metrics?.subjects || []).map((sub, idx) => (
                <tr key={sub.code} style={{ borderBottom: '1px solid #E2E8F0', backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                  <td style={{ padding: '0.65rem', fontWeight: 600, color: '#1A3B8B' }}>{sub.code}</td>
                  <td style={{ padding: '0.65rem' }}>{sub.name}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'center', fontWeight: 600 }}>{sub.attended}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'center' }}>{sub.total}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'center', fontWeight: 700, color: sub.percentage >= 75 ? '#059669' : '#DC2626' }}>
                    {sub.percentage}%
                  </td>
                  <td style={{ padding: '0.65rem', textAlign: 'center' }}>
                    <span style={{
                      backgroundColor: sub.percentage >= 75 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      color: sub.percentage >= 75 ? '#059669' : '#DC2626',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.72rem',
                      fontWeight: 700
                    }}>
                      {sub.percentage >= 75 ? 'ELIGIBLE' : 'DEBARRED RISK'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ backgroundColor: '#F1F5F9', fontWeight: 700, borderTop: '2px solid #CBD5E1' }}>
                <td colSpan="2" style={{ padding: '0.75rem', textAlign: 'left', color: '#0F172A' }}>
                  OVERALL CUMULATIVE ATTENDANCE:
                </td>
                <td style={{ padding: '0.75rem', textAlign: 'center' }}>{report.metrics.attendedLectures}</td>
                <td style={{ padding: '0.75rem', textAlign: 'center' }}>{report.metrics.totalLectures}</td>
                <td style={{ padding: '0.75rem', textAlign: 'center', color: '#059669', fontSize: '0.95rem' }}>
                  {report.metrics.overallPercentage}%
                </td>
                <td style={{ padding: '0.75rem', textAlign: 'center', color: '#059669' }}>
                  COMPLIANT
                </td>
              </tr>
            </tfoot>
          </table>

          {/* Remarks & Signatures */}
          <div style={{ marginTop: '2rem', borderTop: '1px solid #E2E8F0', paddingTop: '1.25rem' }}>
            <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '2.5rem' }}>
              <strong>HOD Endorsement:</strong> {report.hodRemarks}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '1.5rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '180px', borderBottom: '1px solid #000', marginBottom: '0.4rem' }} />
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0F172A' }}>Prof. Neha Gupta</p>
                <p style={{ fontSize: '0.7rem', color: '#64748B' }}>Academic & Exam Coordinator</p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  border: '2px solid #1A3B8B',
                  color: '#1A3B8B',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  marginBottom: '0.4rem'
                }}>
                  <ShieldCheck size={14} /> SRGI VERIFIED OFFICIAL
                </div>
                <p style={{ fontSize: '0.68rem', color: '#64748B' }}>Digitally Certified via EduPort ERP</p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '180px', borderBottom: '1px solid #000', marginBottom: '0.4rem' }} />
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0F172A' }}>Dr. R. K. Sharma</p>
                <p style={{ fontSize: '0.7rem', color: '#64748B' }}>Head of Department (CSE)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
