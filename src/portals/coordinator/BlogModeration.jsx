import React, { useState, useEffect } from 'react';
import { 
  FileCheck, 
  Check, 
  X as XIcon, 
  Clock, 
  User, 
  MessageSquare, 
  Eye, 
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const BlogModeration = ({ coordinatorName }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionRemark, setActionRemark] = useState({});
  const [processingId, setProcessingId] = useState(null);

  const loadBlogs = async () => {
    try {
      const res = await fetch('/api/blogs');
      if (res.ok) {
        const d = await res.json();
        setBlogs(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleModerate = async (blogId, action) => {
    setProcessingId(blogId);
    const comment = actionRemark[blogId] || (action === 'Approve' ? 'Approved for technical excellence and curriculum relevance.' : 'Requires technical revision.');

    try {
      const res = await fetch(`/api/blogs/${blogId}/moderate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          comment,
          coordinatorName: coordinatorName || "Prof. Neha Gupta"
        })
      });
      const data = await res.json();
      if (data.success) {
        loadBlogs();
      }
    } catch (err) {
      alert('Error moderating blog');
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Blog Moderation Queue...</div>;
  }

  const pendingBlogs = blogs.filter(b => b.status === 'Pending Verification');
  const pastBlogs = blogs.filter(b => b.status !== 'Pending Verification');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="srgi-card" style={{
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <FileCheck size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Student Technical Publication Moderation Desk
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Review, endorse, and publish engineering write-ups submitted by students of your section
          </p>
        </div>

        <span className="badge badge-orange">
          {pendingBlogs.length} Pending Verification
        </span>
      </div>

      {/* Pending Moderation Queue */}
      <div>
        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
          Submissions Awaiting Verification ({pendingBlogs.length})
        </h4>

        {pendingBlogs.length === 0 ? (
          <div className="srgi-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            All student publications have been reviewed and moderated!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {pendingBlogs.map(blog => (
              <div key={blog.id} className="srgi-card" style={{ borderLeft: '4px solid var(--srgi-orange)', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="badge badge-navy">{blog.category}</span>
                    <span className="badge badge-warning">Awaiting Approval</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Submitted: {new Date(blog.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                  {blog.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1rem' }}>
                  {blog.content}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '0.8rem', color: 'var(--text-main)' }}>
                  <User size={15} color="var(--srgi-navy)" />
                  <span>Author: <strong>{blog.author}</strong> ({blog.authorRole} • Roll: {blog.authorRoll})</span>
                </div>

                {/* Coordinator Decision Box */}
                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                      Coordinator Editorial Feedback / Approval Note:
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g. Well-explained technical concepts with clear diagrams. Approved for college journal."
                      value={actionRemark[blog.id] || ''}
                      onChange={(e) => setActionRemark({ ...actionRemark, [blog.id]: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.55rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-main)',
                        fontSize: '0.82rem'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                    <button
                      disabled={processingId === blog.id}
                      onClick={() => handleModerate(blog.id, 'Reject')}
                      className="btn-danger"
                      style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                    >
                      <XIcon size={14} /> Reject & Return
                    </button>
                    <button
                      disabled={processingId === blog.id}
                      onClick={() => handleModerate(blog.id, 'Approve')}
                      className="btn-success"
                      style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                    >
                      <Check size={14} /> Approve & Publish Live
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Moderation History */}
      <div className="srgi-card">
        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
          Previously Moderated Publications
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {pastBlogs.map(b => (
            <div key={b.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-subtle)',
              borderRadius: '8px',
              fontSize: '0.82rem'
            }}>
              <div>
                <strong>{b.title}</strong> — {b.author}
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Endorsement: {b.reviewComment}
                </div>
              </div>
              <span className={`badge ${b.status === 'Published' ? 'badge-success' : 'badge-danger'}`}>
                {b.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
