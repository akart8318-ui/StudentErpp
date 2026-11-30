import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Building, 
  MapPin, 
  Send, 
  Sparkles, 
  ExternalLink,
  X,
  CheckCircle
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../components/SocialIcons';

export const AlumniNetwork = ({ studentName, rollNo }) => {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [inquiryAlumni, setInquiryAlumni] = useState(null);
  const [inquiryType, setInquiryType] = useState('Referral & Mock Interview');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [successNotice, setSuccessNotice] = useState('');

  const loadAlumni = async () => {
    try {
      const res = await fetch('/api/alumni');
      if (res.ok) {
        const d = await res.json();
        setAlumni(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlumni();
  }, []);

  const handleSendInquiry = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const res = await fetch('/api/alumni/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          alumniId: inquiryAlumni.id,
          alumniName: inquiryAlumni.name,
          studentName: studentName || "Student",
          rollNo: rollNo || "",
          inquiryType,
          message: inquiryMsg
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessNotice(`Message sent directly to ${inquiryAlumni.name}. Alumnus will respond via verified LinkedIn/Email.`);
        setInquiryAlumni(null);
        setInquiryMsg('');
        setTimeout(() => setSuccessNotice(''), 6000);
      }
    } catch (err) {
      alert('Error sending inquiry');
    } finally {
      setIsSending(false);
    }
  };

  const batches = ['All', 'Batch of 2023', 'Batch of 2022', 'Batch of 2021', 'Batch of 2020'];
  const companies = ['All', 'Google', 'Amazon Web Services (AWS)', 'Microsoft', 'Deloitte'];

  const filteredAlumni = alumni.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          a.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBatch = selectedBatch === 'All' || a.batch === selectedBatch;
    const matchesCompany = selectedCompany === 'All' || a.company === selectedCompany;
    return matchesSearch && matchesBatch && matchesCompany;
  });

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Alumni & Mentorship Network...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <Users size={22} color="var(--srgi-navy)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                SRGI Alumni & Corporate Mentorship Network
              </h3>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Connect with verified graduates placed across leading global technology corporations
            </p>
          </div>
          <span className="badge badge-navy">{alumni.length} Verified Alumni</span>
        </div>

        {/* Filter Controls */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, company (Google, AWS, etc.), or engineering role..."
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem 0.55rem 2.4rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-main)',
                fontSize: '0.85rem'
              }}
            />
          </div>

          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-main)',
              fontSize: '0.82rem'
            }}
          >
            {batches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>

          <select
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-main)',
              fontSize: '0.82rem'
            }}
          >
            {companies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {successNotice && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          color: '#059669',
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          fontSize: '0.85rem',
          fontWeight: 600
        }}>
          <CheckCircle size={18} />
          <span>{successNotice}</span>
        </div>
      )}

      {/* Alumni Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filteredAlumni.map(person => (
          <div 
            key={person.id}
            className="srgi-card srgi-card-hover"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderTop: '4px solid var(--srgi-navy)'
            }}
          >
            <div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img 
                  src={person.avatar} 
                  alt={person.name} 
                  style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }}
                />
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {person.name}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--srgi-orange)', fontWeight: 700, fontSize: '0.82rem' }}>
                    <Building size={14} />
                    <span>{person.company}</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {person.role} • {person.batch}
                  </p>
                </div>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.45', marginBottom: '1rem' }}>
                {person.bio}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Verified LinkedIn Profile"
                    style={{
                      backgroundColor: 'rgba(10, 102, 194, 0.12)',
                      color: '#0A66C2',
                      padding: '0.4rem',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <LinkedinIcon size={16} />
                  </a>
                  <a
                    href={person.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Verified GitHub Repository"
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.08)',
                      color: 'var(--text-main)',
                      padding: '0.4rem',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <GithubIcon size={16} />
                  </a>
                </div>

                <button
                  onClick={() => setInquiryAlumni(person)}
                  className="btn-primary"
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
                >
                  <Send size={13} /> Request Mentorship
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mentorship Inquiry Modal */}
      {inquiryAlumni && (
        <div className="modal-backdrop" onClick={() => setInquiryAlumni(null)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '460px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={20} color="var(--srgi-navy)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                  Contact {inquiryAlumni.name}
                </h3>
              </div>
              <button onClick={() => setInquiryAlumni(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {inquiryAlumni.role} at <strong>{inquiryAlumni.company}</strong> ({inquiryAlumni.batch})
            </p>

            <form onSubmit={handleSendInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Inquiry Purpose:
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                >
                  <option value="Referral & Mock Interview">Referral & Mock Interview</option>
                  <option value="Resume Review & Guidance">Resume Review & System Design Guidance</option>
                  <option value="Industry Project Advice">Campus Project Technical Advice</option>
                  <option value="Off-Campus Placement Strategy">Off-Campus Placement Strategy</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Personal Message / Brief:
                </label>
                <textarea 
                  rows={4}
                  required
                  value={inquiryMsg}
                  onChange={(e) => setInquiryMsg(e.target.value)}
                  placeholder={`Hi ${inquiryAlumni.name}, I am a 6th sem CSE student at SRGI. I am preparing for cloud engineering roles and would love your guidance...`}
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    lineHeight: '1.4'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setInquiryAlumni(null)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSending} className="btn-primary">
                  {isSending ? 'Sending...' : 'Dispatch Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
