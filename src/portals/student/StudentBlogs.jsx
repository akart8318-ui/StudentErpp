import React, { useState, useEffect } from 'react';
import { 
  FileEdit, 
  Send, 
  ThumbsUp, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Tag, 
  User, 
  Sparkles,
  X
} from 'lucide-react';

export const StudentBlogs = ({ authorName, authorRoll }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Artificial Intelligence');
  const [tags, setTags] = useState('AI, MachineLearning, PyTorch');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/blogs/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          tags: tags.split(',').map(t => t.trim()),
          content,
          author: authorName || "Student",
          authorRoll: authorRoll || ""
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowSubmitModal(false);
        setTitle('');
        setContent('');
        loadBlogs();
      }
    } catch (err) {
      alert('Error submitting blog');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (id) => {
    try {
      await fetch(`/api/blogs/${id}/like`, { method: 'POST' });
      setBlogs(prev => prev.map(b => b.id === id ? { ...b, likes: (b.likes || 0) + 1 } : b));
    } catch (e) {}
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Student Articles & Tech Blogs...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Platform Banner */}
      <div className="srgi-card" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <FileEdit size={22} color="var(--srgi-orange)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              SRGI Student Technical Publications Platform
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Publish research notes, tutorials, and engineering articles. Verified by Department Coordinators before public release.
          </p>
        </div>

        <button 
          onClick={() => setShowSubmitModal(true)}
          className="btn-orange"
          style={{ padding: '0.65rem 1.25rem' }}
        >
          <Send size={16} /> Submit New Technical Article
        </button>
      </div>

      {/* Blogs Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {blogs.map(blog => {
          const isPublished = blog.status === 'Published';
          const isPending = blog.status === 'Pending Verification';
          return (
            <div key={blog.id} className="srgi-card srgi-card-hover" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-navy">{blog.category}</span>
                  <span className={`badge ${isPublished ? 'badge-success' : isPending ? 'badge-warning' : 'badge-danger'}`}>
                    {isPublished ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                    {blog.status}
                  </span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {new Date(blog.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
              </div>

              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.6rem' }}>
                {blog.title}
              </h4>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1rem', whiteSpace: 'pre-line' }}>
                {blog.content}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {blog.tags?.map((t, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.72rem',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '4px',
                    color: 'var(--text-muted)'
                  }}>
                    #{t}
                  </span>
                ))}
              </div>

              {/* Author & Review Footer */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '0.85rem',
                fontSize: '0.8rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={15} color="var(--srgi-navy)" />
                  <span style={{ fontWeight: 600 }}>{blog.author}</span>
                  <span style={{ color: 'var(--text-muted)' }}>({blog.authorRole})</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {blog.reviewedBy && (
                    <span style={{ fontSize: '0.75rem', color: '#059669', fontStyle: 'italic' }}>
                      Verified by: {blog.reviewedBy}
                    </span>
                  )}
                  {isPublished && (
                    <button
                      onClick={() => handleLike(blog.id)}
                      className="btn-outline"
                      style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem', gap: '0.35rem' }}
                    >
                      <ThumbsUp size={14} /> {blog.likes || 0} Helpful
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Blog Submission Modal */}
      {showSubmitModal && (
        <div className="modal-backdrop" onClick={() => setShowSubmitModal(false)}>
          <div 
            className="modal-content modal-large" 
            style={{ padding: '2rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileEdit size={22} color="var(--srgi-orange)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Draft Technical Article</h3>
              </div>
              <button onClick={() => setShowSubmitModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateBlog} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Article Title:
                </label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Building Scalable Vector Search Pipelines with FAISS"
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Category:
                  </label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Cloud Engineering">Cloud Engineering</option>
                    <option value="Cyber Security">Cyber Security</option>
                    <option value="Full-Stack Web">Full-Stack Web</option>
                    <option value="Campus Innovations">Campus Innovations</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Tags (Comma separated):
                  </label>
                  <input 
                    type="text" 
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="e.g. AI, Python, LLMs"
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
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Full Article Write-Up:
                </label>
                <textarea 
                  rows={8}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Draft your engineering methodology, technical observations, or tutorial steps..."
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    lineHeight: '1.5'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setShowSubmitModal(false)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-orange">
                  <Send size={16} />
                  <span>{isSubmitting ? 'Transmitting...' : 'Submit to Coordinator Review Queue'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
