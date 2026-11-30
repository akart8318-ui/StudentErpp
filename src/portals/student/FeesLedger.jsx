import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  QrCode, 
  CheckCircle, 
  Clock, 
  Receipt, 
  ArrowUpRight, 
  Download, 
  ShieldCheck, 
  X,
  Smartphone
} from 'lucide-react';

export const FeesLedger = ({ rollNo }) => {
  const [feeData, setFeeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payingAccount, setPayingAccount] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [upiRef, setUpiRef] = useState('');
  const [receiptModal, setReceiptModal] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const loadFees = async () => {
    if (!rollNo) return;
    try {
      const res = await fetch(`/api/fees/${rollNo}`);
      if (res.ok) {
        const d = await res.json();
        setFeeData(d);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (rollNo) {
      loadFees();
    }
  }, [rollNo]);

  const handleOpenPayModal = (acc) => {
    setPayingAccount(acc);
    setPayAmount(acc.pendingAmount);
    setUpiRef(`UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}`);
  };

  const handleExecutePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const res = await fetch('/api/fees/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountId: payingAccount.id,
          amount: payAmount,
          upiId: 'srgi.student@icici',
          transactionRef: upiRef
        })
      });
      const data = await res.json();
      if (data.success) {
        setReceiptModal({
          receiptNo: data.receiptNo,
          accountTitle: payingAccount.title,
          amount: payAmount,
          date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          transactionRef: upiRef,
          rollNo: rollNo || ''
        });
        setPayingAccount(null);
        loadFees();
      }
    } catch (err) {
      alert('Payment simulation error');
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Fee Accounts & Ledger...</div>;
  }

  const accounts = feeData?.accounts || [];
  const ledger = feeData?.ledger || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 3 Dedicated Fee Bifurcation Accounts */}
      <div>
        <div style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Categorized Fee Accounts
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Three dedicated university accounts with real-time balance tracking
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {accounts.map(acc => {
            const isCleared = acc.pendingAmount === 0;
            return (
              <div 
                key={acc.id}
                className="srgi-card srgi-card-hover"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: `4px solid ${isCleared ? 'var(--srgi-emerald)' : 'var(--srgi-orange)'}`
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className={`badge ${isCleared ? 'badge-success' : 'badge-danger'}`}>
                      {isCleared ? 'Cleared' : 'Pending Clearance'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Due: {acc.dueDate}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                    {acc.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: '1.4' }}>
                    {acc.description}
                  </p>

                  <div style={{
                    backgroundColor: 'var(--bg-subtle)',
                    padding: '0.85rem',
                    borderRadius: '8px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.5rem',
                    textAlign: 'center',
                    marginBottom: '1.25rem'
                  }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Total Fee</span>
                      <strong style={{ fontSize: '0.9rem' }}>₹{acc.totalAmount.toLocaleString('en-IN')}</strong>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: '#059669', display: 'block' }}>Paid</span>
                      <strong style={{ fontSize: '0.9rem', color: '#059669' }}>₹{acc.paidAmount.toLocaleString('en-IN')}</strong>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: isCleared ? 'var(--text-muted)' : '#DC2626', display: 'block' }}>Pending</span>
                      <strong style={{ fontSize: '0.9rem', color: isCleared ? 'var(--text-muted)' : '#DC2626' }}>
                        ₹{acc.pendingAmount.toLocaleString('en-IN')}
                      </strong>
                    </div>
                  </div>
                </div>

                <div>
                  {isCleared ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      padding: '0.65rem',
                      backgroundColor: 'rgba(16, 185, 129, 0.1)',
                      color: '#059669',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 700
                    }}>
                      <CheckCircle size={16} /> All Dues Cleared (Receipt Active)
                    </div>
                  ) : (
                    <button
                      onClick={() => handleOpenPayModal(acc)}
                      className="btn-orange"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <QrCode size={16} />
                      <span>Pay Balance (₹{acc.pendingAmount.toLocaleString('en-IN')}) via UPI</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transaction Ledger Table */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Official Fee Payment Ledger
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Immutable audit history of online payments & issued receipts
            </p>
          </div>
          <span className="badge badge-navy">Finance Audit Verified</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Date</th>
                <th style={{ padding: '0.75rem 1rem' }}>Category Account</th>
                <th style={{ padding: '0.75rem 1rem' }}>Receipt Number</th>
                <th style={{ padding: '0.75rem 1rem' }}>Payment Mode & Ref</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Amount Cleared</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Receipt Voucher</th>
              </tr>
            </thead>
            <tbody>
              {ledger.map(tx => (
                <tr key={tx.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{tx.date}</td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: 'var(--srgi-navy)' }}>{tx.category}</td>
                  <td style={{ padding: '0.75rem 1rem', fontFamily: 'monospace' }}>{tx.receiptNo}</td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {tx.mode} <br />
                    <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>{tx.refNo}</span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: 800, color: '#059669' }}>
                    ₹{tx.amount.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span className="badge badge-success">{tx.status}</span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => setReceiptModal({
                        receiptNo: tx.receiptNo,
                        accountTitle: tx.category,
                        amount: tx.amount,
                        date: tx.date,
                        transactionRef: tx.refNo,
                        rollNo: rollNo || ''
                      })}
                      className="btn-outline"
                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                    >
                      <Receipt size={14} /> View Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* UPI Payment Modal with Dynamic QR Code */}
      {payingAccount && (
        <div className="modal-backdrop" onClick={() => setPayingAccount(null)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '440px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ backgroundColor: 'rgba(232, 80, 29, 0.12)', color: 'var(--srgi-orange)', padding: '0.5rem', borderRadius: '8px' }}>
                  <Smartphone size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>SRGI UPI Clearing Gateway</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Scan & Pay Instant Clearing</p>
                </div>
              </div>
              <button onClick={() => setPayingAccount(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleExecutePayment} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div style={{ textAlign: 'center', backgroundColor: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                <p style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '0.75rem', fontWeight: 600 }}>
                  Scan using Google Pay, PhonePe, Paytm, or BHIM
                </p>
                
                {/* Simulated dynamic UPI QR code */}
                <div style={{
                  display: 'inline-block',
                  padding: '12px',
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1A3B8B',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
                }}>
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(`upi://pay?pa=srgi.accounts@icici&pn=SRGI_College&am=${payAmount}&cu=INR&tn=${payingAccount.title}`)}`}
                    alt="UPI Payment QR"
                    style={{ width: '160px', height: '160px', display: 'block' }}
                  />
                </div>

                <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#0F172A', fontWeight: 700 }}>
                  UPI VPA: <span style={{ color: 'var(--srgi-navy)' }}>srgi.accounts@icici</span>
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--srgi-orange)', marginTop: '0.25rem' }}>
                  ₹{Number(payAmount).toLocaleString('en-IN')}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Amount to Clear (₹):
                </label>
                <input 
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  max={payingAccount.pendingAmount}
                  required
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
                  UPI Reference / UTR Number:
                </label>
                <input 
                  type="text"
                  value={upiRef}
                  onChange={(e) => setUpiRef(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    fontFamily: 'monospace'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-outline" onClick={() => setPayingAccount(null)}>
                  Cancel
                </button>
                <button type="submit" disabled={isProcessing} className="btn-orange">
                  <CheckCircle size={16} />
                  <span>{isProcessing ? 'Verifying...' : 'Verify & Clear Fee'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Printable Fee Receipt Voucher Modal */}
      {receiptModal && (
        <div className="modal-backdrop" onClick={() => setReceiptModal(null)}>
          <div 
            className="modal-content print-area" 
            style={{ maxWidth: '540px', padding: '2rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginBottom: '1rem' }}>
              <button onClick={() => window.print()} className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                <Download size={14} /> Print / Save PDF
              </button>
              <button onClick={() => setReceiptModal(null)} className="btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                <X size={14} /> Close
              </button>
            </div>

            <div style={{
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              border: '2px solid #1A3B8B',
              borderRadius: '12px',
              padding: '1.75rem'
            }}>
              <div style={{ textAlign: 'center', borderBottom: '2px dashed #CBD5E1', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <img src="/srgi-logo.jpeg" alt="SRGI Logo" style={{ width: '50px', height: '50px', objectFit: 'contain', marginBottom: '0.25rem' }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1A3B8B' }}>
                  SR GROUP OF INSTITUTIONS (SRGI), JHANSI
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#64748B' }}>Official Digital E-Receipt Voucher</p>
                <div style={{ display: 'inline-block', backgroundColor: '#DCFCE7', color: '#166534', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                  FEE PAYMENT CLEARED
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.82rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Receipt Number:</span>
                  <strong style={{ fontFamily: 'monospace' }}>{receiptModal.receiptNo}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Transaction Date:</span>
                  <strong>{receiptModal.date}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Student University Roll No:</span>
                  <strong>{receiptModal.rollNo}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Account Head:</span>
                  <strong>{receiptModal.accountTitle}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>UPI Ref / UTR:</span>
                  <span style={{ fontFamily: 'monospace' }}>{receiptModal.transactionRef}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E2E8F0', paddingTop: '0.6rem', marginTop: '0.4rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>Total Amount Received:</span>
                  <strong style={{ fontSize: '1.2rem', color: '#1A3B8B' }}>
                    ₹{Number(receiptModal.amount).toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              <div style={{ textAlign: 'center', borderTop: '1px dashed #CBD5E1', paddingTop: '1rem', fontSize: '0.72rem', color: '#64748B' }}>
                This is a computer generated verifiable receipt issued under the authority of Finance Officer, SRGI.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
