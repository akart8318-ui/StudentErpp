import React, { useState, useEffect, useRef } from 'react';
import { 
  FolderLock, 
  Upload, 
  FileText, 
  Image as ImageIcon, 
  Eye, 
  Download, 
  Plus, 
  X, 
  CheckCircle,
  FileCheck,
  ExternalLink
} from 'lucide-react';

export const DigitalVault = ({ rollNo, studentName }) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Form states for upload
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('Marksheets');
  const [docDesc, setDocDesc] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const categories = ['All', 'Marksheets', 'Admit Cards', 'Certificates', 'Assignments'];

  const loadDocuments = async () => {
    try {
      const res = await fetch(`/api/documents?rollNo=${rollNo || ''}`);
      if (res.ok) {
        const d = await res.json();
        setDocuments(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, [rollNo]);

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('rollNo', rollNo || '');
      formData.append('title', docTitle);
      formData.append('category', docCategory);
      formData.append('description', docDesc);
      if (selectedFile) {
        formData.append('file', selectedFile);
      }

      const res = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        setShowUploadModal(false);
        setDocTitle('');
        setDocDesc('');
        setSelectedFile(null);
        loadDocuments();
      }
    } catch (err) {
      alert('Upload error');
    } finally {
      setIsUploading(false);
    }
  };

  const filteredDocs = selectedCategory === 'All' 
    ? documents 
    : documents.filter(d => d.category === selectedCategory);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Digital Documents Vault...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Vault Header & Category Filters */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <FolderLock size={22} color="var(--srgi-navy)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                Digital Documents Vault
              </h3>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Encrypted institutional repository for academic marksheets, admit cards, and certificates
            </p>
          </div>

          <button 
            onClick={() => setShowUploadModal(true)}
            className="btn-primary"
            style={{ padding: '0.65rem 1.15rem' }}
          >
            <Upload size={16} /> Upload New Document
          </button>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? 'btn-primary' : 'btn-outline'}
              style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', borderRadius: '9999px' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {filteredDocs.map(doc => {
          const isPdf = doc.fileType === 'pdf';
          return (
            <div 
              key={doc.id}
              className="srgi-card srgi-card-hover"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderLeft: '4px solid var(--srgi-navy)'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{
                    backgroundColor: isPdf ? 'rgba(239, 68, 68, 0.12)' : 'rgba(16, 185, 129, 0.12)',
                    color: isPdf ? '#DC2626' : '#059669',
                    padding: '0.5rem',
                    borderRadius: '8px'
                  }}>
                    {isPdf ? <FileText size={20} /> : <ImageIcon size={20} />}
                  </div>
                  <span className="badge badge-navy" style={{ fontSize: '0.7rem' }}>
                    {doc.category}
                  </span>
                </div>

                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  {doc.title}
                </h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4', marginBottom: '0.75rem' }}>
                  {doc.description}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  <span>Size: {doc.fileSize}</span>
                  <span>Uploaded: {doc.uploadDate}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <button 
                    onClick={() => setPreviewDoc(doc)}
                    className="btn-outline"
                    style={{ fontSize: '0.75rem', padding: '0.45rem', justifyContent: 'center' }}
                  >
                    <Eye size={14} /> Preview
                  </button>
                  <a
                    href={doc.url}
                    download={doc.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ fontSize: '0.75rem', padding: '0.45rem', justifyContent: 'center', textDecoration: 'none' }}
                  >
                    <Download size={14} /> Download
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* In-App Live File Previewer Modal */}
      {previewDoc && (
        <div className="modal-backdrop" onClick={() => setPreviewDoc(null)}>
          <div 
            className="modal-content modal-large" 
            style={{ padding: '1.75rem', maxHeight: '92vh', display: 'flex', flexDirection: 'column' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{previewDoc.title}</h3>
                <span className="badge badge-navy">{previewDoc.category} • {previewDoc.fileSize}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a 
                  href={previewDoc.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-outline" 
                  style={{ padding: '0.4rem 0.75rem', fontSize: '0.78rem', textDecoration: 'none' }}
                >
                  <ExternalLink size={14} /> New Window
                </a>
                <button onClick={() => setPreviewDoc(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} />
                </button>
              </div>
            </div>

            <div style={{
              flex: 1,
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              overflow: 'hidden',
              minHeight: '440px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {previewDoc.fileType === 'pdf' ? (
                <iframe 
                  src={previewDoc.url} 
                  title={previewDoc.title}
                  style={{ width: '100%', height: '520px', border: 'none' }}
                />
              ) : (
                <img 
                  src={previewDoc.url} 
                  alt={previewDoc.title} 
                  style={{ maxWidth: '100%', maxHeight: '520px', objectFit: 'contain' }}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Document Upload Modal */}
      {showUploadModal && (
        <div className="modal-backdrop" onClick={() => setShowUploadModal(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '460px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Upload size={22} color="var(--srgi-navy)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Upload to Vault</h3>
              </div>
              <button onClick={() => setShowUploadModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Document Title:
                </label>
                <input 
                  type="text" 
                  required
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="e.g. Even Sem 2026 Admit Card"
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Document Category:
                </label>
                <select 
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                >
                  <option value="Marksheets">Marksheets</option>
                  <option value="Admit Cards">Admit Cards</option>
                  <option value="Certificates">Certificates</option>
                  <option value="Assignments">Assignments</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Brief Description:
                </label>
                <input 
                  type="text" 
                  value={docDesc}
                  onChange={(e) => setDocDesc(e.target.value)}
                  placeholder="e.g. Officially certified copy with controller seal"
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Select File (PDF or Image):
                </label>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  accept=".pdf,image/*"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    border: '1px dashed var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    fontSize: '0.8rem'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </button>
                <button type="submit" disabled={isUploading} className="btn-primary">
                  {isUploading ? 'Uploading...' : 'Save to Vault'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
