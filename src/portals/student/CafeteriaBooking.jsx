import React, { useState, useEffect } from 'react';
import { 
  UtensilsCrossed, 
  Coffee, 
  Clock, 
  CheckCircle, 
  QrCode, 
  Ticket, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Store,
  Sparkles,
  X
} from 'lucide-react';

export const CafeteriaBooking = ({ studentName, rollNo }) => {
  const [cafeteriaData, setCafeteriaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedOutlet, setSelectedOutlet] = useState('out-1');
  const [seatingMode, setSeatingMode] = useState('With Seats (Reserved Dine-In Table)');
  const [cart, setCart] = useState({});
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [upiVerified, setUpiVerified] = useState(false);
  const [generatedToken, setGeneratedToken] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetch('/api/cafeteria');
      if (res.ok) {
        const d = await res.json();
        setCafeteriaData(d);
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

  const outlets = cafeteriaData?.outlets || [];
  const allMenu = cafeteriaData?.menu || [];
  const pastBookings = cafeteriaData?.bookings || [];

  const currentOutlet = outlets.find(o => o.id === selectedOutlet) || outlets[0];
  const outletMenu = allMenu.filter(m => m.outletId === selectedOutlet);

  const updateCart = (itemId, delta) => {
    setCart(prev => {
      const currentQty = prev[itemId] || 0;
      const newQty = Math.max(0, currentQty + delta);
      if (newQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: newQty };
    });
  };

  const cartItemsList = Object.entries(cart).map(([itemId, qty]) => {
    const item = allMenu.find(m => m.id === itemId);
    return { ...item, qty };
  }).filter(Boolean);

  const cartTotal = cartItemsList.reduce((acc, curr) => acc + curr.price * curr.qty, 0);

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    if (!upiVerified) {
      alert('Please scan and verify UPI QR payment to proceed.');
      return;
    }
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/cafeteria/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: studentName || "Student",
          rollNo: rollNo || "",
          outlet: currentOutlet.name,
          seatingMode,
          items: cartItemsList.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
          totalAmount: cartTotal,
          upiRef: `UPI/CAF-${Math.floor(1000000000 + Math.random() * 9000000000)}`
        })
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedToken(data.booking);
        setCart({});
        setShowCheckoutModal(false);
        setUpiVerified(false);
        loadData();
      }
    } catch (err) {
      alert('Booking error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Cafeteria Outlets & Menus...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Outlet Selection Pills */}
      <div className="srgi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Campus Food Courts & Cafeterias
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Select outlet, order meals, choose seating mode, and generate instant pick-up token
            </p>
          </div>
          <span className="badge badge-orange">Pre-Booking Active</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {outlets.map(outlet => {
            const isSelected = selectedOutlet === outlet.id;
            return (
              <div
                key={outlet.id}
                onClick={() => { setSelectedOutlet(outlet.id); setCart({}); }}
                style={{
                  border: isSelected ? '2px solid var(--srgi-orange)' : '1px solid var(--border-color)',
                  backgroundColor: isSelected ? 'rgba(232, 80, 29, 0.04)' : 'var(--bg-subtle)',
                  borderRadius: '12px',
                  padding: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Store size={18} color={isSelected ? 'var(--srgi-orange)' : 'var(--srgi-navy)'} />
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {outlet.name}
                    </h4>
                  </div>
                  <span className="badge badge-navy" style={{ fontSize: '0.7rem' }}>
                    ⭐ {outlet.rating}
                  </span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  {outlet.location}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>{outlet.tag}</span>
                  <span>{outlet.openHours}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Order Area: Menu Grid + Cart Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'flex-start' }}>
        
        {/* Menu Items */}
        <div className="srgi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {currentOutlet.name} Menu
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Freshly prepared campus culinary selections
              </p>
            </div>
            <span className="badge badge-navy">{outletMenu.length} Items Available</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
            {outletMenu.map(item => {
              const qty = cart[item.id] || 0;
              return (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '10px',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span style={{
                        display: 'inline-block',
                        width: '14px',
                        height: '14px',
                        border: '2px solid #16A34A',
                        borderRadius: '2px',
                        position: 'relative'
                      }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: '#16A34A',
                          position: 'absolute',
                          top: '2px',
                          left: '2px'
                        }} />
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Prep: {item.prepTime}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.4rem' }}>
                      {item.name}
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                      Category: {item.category}
                    </p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--srgi-navy)' }}>
                      ₹{item.price}
                    </span>

                    {qty === 0 ? (
                      <button
                        onClick={() => updateCart(item.id, 1)}
                        className="btn-outline"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                      >
                        <Plus size={14} /> Add
                      </button>
                    ) : (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        padding: '0.2rem 0.4rem'
                      }}>
                        <button
                          onClick={() => updateCart(item.id, -1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--srgi-orange)' }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, minWidth: '16px', textAlign: 'center' }}>
                          {qty}
                        </span>
                        <button
                          onClick={() => updateCart(item.id, 1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--srgi-emerald)' }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart & Seating Mode Panel */}
        <div className="srgi-card" style={{ position: 'sticky', top: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <ShoppingBag size={20} color="var(--srgi-orange)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Your Tray</h3>
          </div>

          {/* Seating Mode Selection */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Select Seating Mode:
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <button
                type="button"
                onClick={() => setSeatingMode('With Seats (Reserved Dine-In Table)')}
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  border: seatingMode.includes('With Seats') ? '2px solid var(--srgi-navy)' : '1px solid var(--border-color)',
                  backgroundColor: seatingMode.includes('With Seats') ? 'rgba(26,59,139,0.06)' : 'var(--bg-subtle)',
                  color: 'var(--text-main)',
                  fontWeight: seatingMode.includes('With Seats') ? 700 : 500,
                  fontSize: '0.8rem',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                🍽️ With Seats (Reserved Dine-In Table)
              </button>
              <button
                type="button"
                onClick={() => setSeatingMode('No Seats (Express Takeaway Counter)')}
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  border: seatingMode.includes('No Seats') ? '2px solid var(--srgi-orange)' : '1px solid var(--border-color)',
                  backgroundColor: seatingMode.includes('No Seats') ? 'rgba(232,80,29,0.06)' : 'var(--bg-subtle)',
                  color: 'var(--text-main)',
                  fontWeight: seatingMode.includes('No Seats') ? 700 : 500,
                  fontSize: '0.8rem',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                ⚡ No Seats (Express Takeaway Counter)
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div style={{ maxHeight: '220px', overflowY: 'auto', marginBottom: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
            {cartItemsList.length === 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
                Your tray is currently empty. Add items from the menu.
              </p>
            ) : (
              cartItemsList.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.82rem' }}>
                  <div>
                    <span style={{ fontWeight: 600 }}>{item.name}</span>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '0.4rem' }}>&times; {item.qty}</span>
                  </div>
                  <strong style={{ color: 'var(--srgi-navy)' }}>₹{item.price * item.qty}</strong>
                </div>
              ))
            )}
          </div>

          {/* Cart Total & Order Trigger */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.05rem', fontWeight: 800 }}>
              <span>Total Payable:</span>
              <span style={{ color: 'var(--srgi-orange)' }}>₹{cartTotal}</span>
            </div>
          </div>

          <button
            disabled={cartTotal === 0}
            onClick={() => setShowCheckoutModal(true)}
            className="btn-orange"
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}
          >
            <QrCode size={16} /> Pay via UPI & Generate Token
          </button>
        </div>
      </div>

      {/* Generated Token Voucher Card */}
      {generatedToken && (
        <div className="srgi-card" style={{
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          border: '2px solid var(--srgi-navy)',
          padding: '2rem',
          maxWidth: '560px',
          margin: '0 auto',
          position: 'relative'
        }}>
          <div style={{ textAlign: 'center', borderBottom: '2px dashed #CBD5E1', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
            <span className="badge badge-orange" style={{ marginBottom: '0.5rem' }}>
              CAMPUS DINING PASS
            </span>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#1A3B8B' }}>
              {generatedToken.outlet}
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#64748B' }}>Mode: {generatedToken.seatingMode}</p>
          </div>

          <div style={{ textAlign: 'center', backgroundColor: '#F1F5F9', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Cryptographically Unique Token ID
            </span>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#E8501D', letterSpacing: '0.08em', margin: '0.25rem 0' }}>
              {generatedToken.token}
            </div>
            <span style={{ fontSize: '0.8rem', color: '#166534', fontWeight: 700 }}>
              ✔ {generatedToken.paymentStatus}
            </span>
          </div>

          <div style={{ fontSize: '0.82rem', marginBottom: '1rem', lineHeight: '1.6' }}>
            <div><strong>Student:</strong> {generatedToken.studentName} (Roll: {generatedToken.rollNo})</div>
            <div><strong>Order Items:</strong> {generatedToken.items.map(i => `${i.name} (${i.qty})`).join(', ')}</div>
            <div><strong>Amount Cleared:</strong> ₹{generatedToken.totalAmount} via UPI</div>
          </div>

          <button onClick={() => setGeneratedToken(null)} className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
            Dismiss Token View
          </button>
        </div>
      )}

      {/* Integrated UPI QR Scan & Payment Verification Modal */}
      {showCheckoutModal && (
        <div className="modal-backdrop" onClick={() => setShowCheckoutModal(false)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '440px', padding: '1.75rem' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <QrCode size={22} color="var(--srgi-orange)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Cafeteria UPI Gateway</h3>
              </div>
              <button onClick={() => setShowCheckoutModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ textAlign: 'center', backgroundColor: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0', marginBottom: '1.25rem' }}>
              <p style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '0.75rem', fontWeight: 600 }}>
                Scan to pay for {currentOutlet.name}
              </p>
              
              <div style={{
                display: 'inline-block',
                padding: '10px',
                backgroundColor: '#FFFFFF',
                border: '2px solid #1A3B8B',
                borderRadius: '10px'
              }}>
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`upi://pay?pa=srgi.canteen@icici&pn=SRGI_Cafeteria&am=${cartTotal}&cu=INR`)}`}
                  alt="Cafeteria UPI QR"
                  style={{ width: '150px', height: '150px', display: 'block' }}
                />
              </div>

              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--srgi-orange)', marginTop: '0.5rem' }}>
                ₹{cartTotal}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                VPA: srgi.canteen@icici
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', backgroundColor: 'var(--bg-subtle)', padding: '0.75rem', borderRadius: '8px' }}>
              <input 
                type="checkbox" 
                id="upiCheck" 
                checked={upiVerified} 
                onChange={(e) => setUpiVerified(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="upiCheck" style={{ fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
                I have scanned and completed UPI payment of ₹{cartTotal}
              </label>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn-outline" onClick={() => setShowCheckoutModal(false)}>
                Cancel
              </button>
              <button 
                type="button" 
                disabled={!upiVerified || isSubmitting} 
                onClick={handleConfirmOrder} 
                className="btn-orange"
              >
                <Ticket size={16} />
                <span>{isSubmitting ? 'Confirming...' : 'Generate SRGI Token'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
