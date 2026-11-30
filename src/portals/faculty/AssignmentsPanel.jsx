import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Plus, 
  CheckCircle, 
  Clock, 
  FileText, 
  Save, 
  X, 
  Award,
  Sparkles
} from 'lucide-react';

export const AssignmentsPanel = ({ facultyName }) => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Data Structures & Algorithms (KCS-301)');
  const [dueDate, setDueDate] = useState('2026-11-08');
  const [totalMarks, setTotalMarks] = useState('20');
  const [instructions, setInstructions] = useState('');
  const [gradingSub, setGradingSub] = useState(null);
  const [scoreInput, setScoreInput] = useState('');
  const [remarksInput, setRemarksInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadAssignments = async () => {
    try {
      const res = await fetch('/api/assignments');
      if (res.ok) {
        const d = await res.json();
        setAssignments(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssignments();
  }, []);

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/assignments/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          subject,
          dueDate,
          totalMarks,
          instructions,
          faculty: facultyName || "Dr. Amit Verma"
        })
      });
      const data = await res.json();
      if (data.success) {
        setShowCreateModal(false);
        setTitle('');
        setInstructions('');
        loadAssignments();
      }
    } catch (err) {
      alert('Error creating assignment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveGrade = async (e) => {
    e.preventDefault();
    if (!gradingSub) return;

    try {
      const res = await fetch(`/api/assignments/${gradingSub.assignmentId}/grade`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentRoll: gradingSub.submission.rollNo,
          score: scoreInput,
          remarks: remarksInput
        })
      });
      const data = await res.json();
      if (data.success) {
        setGradingSub(null);
        loadAssignments();
      }
    } catch (err) {
      alert('Error saving grade');
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Course Assignments...</div>;
  }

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
            <BookOpen size={22} color="var(--srgi-navy)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Assignments Publishing & Continuous Evaluation
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Publish laboratory prompts, homework assignments, and score student submissions
          </p>
        </div>

        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn-primary"
          style={{ padding: '0.65rem 1.25rem' }}
        >
          <Plus size={16} /> Publish New Assignment Prompt
        </button>
      </div>

      {/* Assignments List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {assignments.map(asg => (
          <div key={asg.id} className="srgi-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div>
                <span className="badge badge-navy" style={{ marginBottom: '0.35rem' }}>
                  {asg.subject}
                </span>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  {asg.title}
                </h4>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-orange">Due: {asg.dueDate}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.2rem' }}>
                  Max Score: {asg.totalMarks} Marks
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
              {asg.instructions}
            </p>

            {/* Submissions Section */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                Student Submissions ({asg.submissions?.length || 0} Submitted)
              </h5>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {asg.submissions?.map(sub => {
                  const isGraded = sub.status === 'Graded';
                  return (
                    <div 
                      key={sub.rollNo}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: 'var(--bg-subtle)',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        fontSize: '0.82rem'
                      }}
                    >
                      <div>
                        <strong>{sub.studentName}</strong> (Roll: {sub.rollNo})
                        <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                          Submitted: {sub.submissionDate}
                        </span>
                        {sub.remarks && (
                          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
                            Feedback: {sub.remarks}
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {isGraded ? (
                          <span style={{
                            backgroundColor: 'rgba(16, 185, 129, 0.12)',
                            color: '#059669',
                            padding: '0.25rem 0.6rem',
                            borderRadius: '4px',
                            fontWeight: 800
                          }}>
                            Score: {sub.score} / {asg.totalMarks}
                          </span>
                        ) : (
                          <span className="badge badge-warning">Pending Review</span>
                        )}

                        <button
                          onClick={() => {
                            setGradingSub({ assignmentId: asg.id, submission: sub, maxMarks: asg.totalMarks });
                            setScoreInput(sub.score || '');
                            setRemarksInput(sub.remarks || '');
                          }}
                          className="btn-outline"
                          style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                        >
                          <Award size={13} /> {isGraded ? 'Edit Grade' : 'Score Submission'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Publish Assignment Modal */}
      {showCreateModal && (
        <div className="modal-backdrop" onClick={() => setShowCreateModal(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '480px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={20} color="var(--srgi-navy)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Publish Assignment</h3>
              </div>
              <button onClick={() => setShowCreateModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Subject:
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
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
                  <option value="Data Structures & Algorithms (KCS-301)">Data Structures & Algorithms (KCS-301)</option>
                  <option value="Computer Organization & Architecture (KCS-302)">Computer Organization & Architecture (KCS-302)</option>
                  <option value="Discrete Structures & Graph Theory (KCS-303)">Discrete Structures & Graph Theory (KCS-303)</option>
                  <option value="Technical Communication (BAS-301)">Technical Communication (BAS-301)</option>
                  <option value="Data Structures Lab (KCS-351)">Data Structures Lab (KCS-351)</option>
                  <option value="Computer Organization Lab (KCS-352)">Computer Organization Lab (KCS-352)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Assignment Title:
                </label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Assignment 3: Binary Tree Balancing & AVL Trees"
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Submission Due Date:
                  </label>
                  <input 
                    type="date" 
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem',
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
                    Max Total Marks:
                  </label>
                  <input 
                    type="number" 
                    required
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem',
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
                  Instructions & Guidelines:
                </label>
                <textarea 
                  rows={4}
                  required
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Provide problem statements, expected datasets, and deliverables..."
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
                <button type="button" className="btn-outline" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Publishing...' : 'Publish to Section Roster'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grade Student Submission Modal */}
      {gradingSub && (
        <div className="modal-backdrop" onClick={() => setGradingSub(null)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '440px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Score Submission</h3>
              <button onClick={() => setGradingSub(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Candidate: <strong>{gradingSub.submission.studentName}</strong> ({gradingSub.submission.rollNo})
            </p>

            <form onSubmit={handleSaveGrade} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Score (Out of {gradingSub.maxMarks}):
                </label>
                <input 
                  type="number"
                  required
                  max={gradingSub.maxMarks}
                  min={0}
                  value={scoreInput}
                  onChange={(e) => setScoreInput(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.9rem',
                    fontWeight: 700
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Faculty Evaluation Remarks:
                </label>
                <textarea 
                  rows={3}
                  value={remarksInput}
                  onChange={(e) => setRemarksInput(e.target.value)}
                  placeholder="e.g. Excellent modular code and clean loss visualizations."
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

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-outline" onClick={() => setGradingSub(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={15} /> Save Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
