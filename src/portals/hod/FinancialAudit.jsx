import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Search, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle, 
  DollarSign, 
  Building,
  Download
} from 'lucide-react';

export const FinancialAudit = () => {
  const [auditData, setAuditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetch('/api/hod/finance-audit')
      .then(res => res.json())
      .then(d => setAuditData(d))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Department Financial Audit...</div>;
  }

  const students = auditData?.students || [];

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.rollNo.includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || s.clearanceStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Department Financial Overview Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.75rem',
        display: 'grid',
        gridTemplateColumns: '1.2fr repeat(3, 1fr)',
        gap: '1.5rem',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <CreditCard size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Department Student Financial Ledger Audit
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Institutional audit oversight of tuition fees, transport accounts, and hostel dues
          </p>
        </div>

        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Total Collection</span>
          <strong style={{ fontSize: '1.35rem', color: '#059669' }}>{auditData?.departmentTotalCollected}</strong>
        </div>

        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Outstanding Dues</span>
          <strong style={{ fontSize: '1.35rem', color: '#DC2626' }}>{auditData?.departmentTotalDues}</strong>
        </div>

        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Fee Clearance Rate</span>
          <strong style={{ fontSize: '1.35rem', color: 'var(--srgi-navy)' }}>{auditData?.clearancePercentage}</strong>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="srgi-card" style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search student ledger by name or university roll number..."
            style={{
              width: '100%',
              padding: '0.55rem 0.75rem 0.55rem 2.4rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-main)',
              fontSize: '0.85rem'
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={() => window.print()} className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 0.9rem' }}>
            <Download size={14} /> Export Audit Ledger
          </button>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="srgi-card">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Roll Number</th>
                <th style={{ padding: '0.75rem 1rem' }}>Student Name</th>
                <th style={{ padding: '0.75rem 1rem' }}>Section</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Academic Tuition</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Bus / Transport</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Hostel & Mess</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Total Outstanding Due</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Audit Clearance</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(st => (
                <tr key={st.rollNo} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 700, fontFamily: 'monospace', color: 'var(--srgi-navy)' }}>
                    {st.rollNo}
                  </td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{st.name}</td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{st.section}</td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: st.academicFee.due === 0 ? '#059669' : '#DC2626' }}>
                      ₹{st.academicFee.paid.toLocaleString('en-IN')} / ₹{st.academicFee.total.toLocaleString('en-IN')}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: st.transportFee.due === 0 ? '#059669' : '#DC2626' }}>
                      ₹{st.transportFee.paid.toLocaleString('en-IN')} (Cleared)
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: st.hostelFee.due === 0 ? '#059669' : '#DC2626' }}>
                      ₹{st.hostelFee.paid.toLocaleString('en-IN')} / ₹{st.hostelFee.total.toLocaleString('en-IN')}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: 800, color: '#DC2626' }}>
                    ₹{st.totalDue.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span className="badge badge-warning">
                      Partial Clearance
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
