import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Bell, 
  Sun, 
  Moon, 
  LogOut, 
  ShieldCheck, 
  Check, 
  Trash2, 
  ExternalLink,
  User,
  Sparkles,
  MessageSquare
} from 'lucide-react';

export const Navbar = ({ onOpenWhatsApp }) => {
  const { user, role, openLogoutModal } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const popoverRef = useRef(null);

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const res = await fetch(`/api/notifications?userId=${user?.id || ''}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      }
    } catch (e) {
      console.warn('Notifications fetch err:', e);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000);
    return () => clearInterval(interval);
  }, [user]);

  // Handle outside click for popover
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setShowNotifPopover(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAsRead = async (id, e) => {
    e?.stopPropagation();
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {}
  };

  const dismissNotif = async (id, e) => {
    e?.stopPropagation();
    try {
      await fetch(`/api/notifications/${id}/dismiss`, { method: 'POST' });
      const removed = notifications.find(n => n.id === id);
      setNotifications(prev => prev.filter(n => n.id !== id));
      if (removed && !removed.isRead) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {}
  };

  const getRoleDetails = () => {
    switch (role) {
      case 'faculty':
        return { 
          label: 'Faculty Portal', 
          class: 'badge-success', 
          icon: '👨‍🏫', 
          sessionText: `Faculty Session Active • ${user?.department || 'Engineering Faculty'}` 
        };
      case 'coordinator':
        return { 
          label: 'Coordinator Desk', 
          class: 'badge-navy', 
          icon: '📋', 
          sessionText: `Coordination Active • ${user?.department || user?.section || 'Engineering Section'}` 
        };
      case 'hod':
        return { 
          label: 'Head of Department', 
          class: 'badge-orange', 
          icon: '🏛️', 
          sessionText: `Executive HOD Suite • ${user?.department || 'Department'}` 
        };
      default:
        return { 
          label: 'Student Portal', 
          class: 'badge-navy', 
          icon: '🎓', 
          sessionText: `Session Active • ${user?.branch || 'B.Tech'} (${user?.section || '3rd Sem'})` 
        };
    }
  };

  const roleInfo = getRoleDetails();

  return (
    <header style={{
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 800,
      backdropFilter: 'blur(10px)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
    }}>
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}>
        {/* Left: Brand Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <img 
            src="/srgi-logo.jpeg" 
            alt="SRGI Official Crest" 
            style={{ 
              width: '42px', 
              height: '42px', 
              objectFit: 'contain', 
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              background: '#FFF'
            }} 
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ 
                fontSize: '1.25rem', 
                fontWeight: 800, 
                color: 'var(--srgi-navy)', 
                letterSpacing: '-0.02em',
                lineHeight: 1.1
              }}>
                EduPort<span style={{ color: 'var(--srgi-orange)' }}>ERP</span>
              </span>
              <span style={{
                fontSize: '0.65rem',
                fontWeight: 800,
                backgroundColor: 'var(--srgi-orange)',
                color: '#FFF',
                padding: '0.1rem 0.4rem',
                borderRadius: '4px',
                letterSpacing: '0.05em'
              }}>
                SRGI EDITION
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              SR Group of Institutions • AKTU Code 133
            </p>
          </div>
        </div>

        {/* Center: Active Greeting & Session Indicator Capsule */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          backgroundColor: 'var(--bg-subtle)',
          padding: '0.4rem 0.85rem',
          borderRadius: '9999px',
          border: '1px solid var(--border-color)',
          fontSize: '0.8rem'
        }}>
          <span style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '50%', 
            backgroundColor: '#10B981', 
            boxShadow: '0 0 8px #10B981',
            display: 'inline-block' 
          }} />
          <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>
            {user?.name || 'Active User'}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>•</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
            {roleInfo.sessionText}
          </span>
        </div>

        {/* Right: Actions, Role Pill, Notifications, Theme, Safe Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          
          {/* Contextual Active Role Pill */}
          <div className={`badge ${roleInfo.class}`} style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}>
            <span>{roleInfo.icon}</span>
            <span>{roleInfo.label}</span>
          </div>

          {/* Real-time Notification Popover */}
          <div style={{ position: 'relative' }} ref={popoverRef}>
            <button
              onClick={() => setShowNotifPopover(!showNotifPopover)}
              style={{
                position: 'relative',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: 'pointer',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  backgroundColor: 'var(--srgi-orange)',
                  color: '#FFF',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(232, 80, 29, 0.4)'
                }}>
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Popover Dropdown */}
            {showNotifPopover && (
              <div style={{
                position: 'absolute',
                top: '115%',
                right: 0,
                width: '360px',
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                boxShadow: '0 12px 28px rgba(0,0,0,0.18)',
                zIndex: 999,
                overflow: 'hidden'
              }}>
                <div style={{
                  padding: '0.85rem 1rem',
                  borderBottom: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--bg-subtle)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Bell size={16} color="var(--srgi-navy)" />
                    <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>Campus Alerts</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {unreadCount} unread
                  </span>
                </div>

                <div style={{ maxHeight: '340px', overflowY: 'auto' }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      No notifications at this time.
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div
                        key={notif.id}
                        style={{
                          padding: '0.85rem 1rem',
                          borderBottom: '1px solid var(--border-subtle)',
                          backgroundColor: notif.isRead ? 'transparent' : 'rgba(26, 59, 139, 0.04)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.3rem',
                          transition: 'background-color 0.15s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: notif.category === 'Attendance' ? 'var(--srgi-orange)' : 'var(--srgi-navy)',
                            textTransform: 'uppercase'
                          }}>
                            {notif.category || 'General'}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            {!notif.isRead && (
                              <button
                                onClick={(e) => markAsRead(notif.id, e)}
                                title="Mark as read"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--srgi-emerald)' }}
                              >
                                <Check size={14} />
                              </button>
                            )}
                            <button
                              onClick={(e) => dismissNotif(notif.id, e)}
                              title="Dismiss"
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                          {notif.title}
                        </h4>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                          {notif.message}
                        </p>

                        {/* If this is an absent alert with WhatsApp dispatch */}
                        {notif.whatsappDeepLink && (
                          <div style={{ marginTop: '0.4rem' }}>
                            <button
                              onClick={() => {
                                setShowNotifPopover(false);
                                onOpenWhatsApp({
                                  studentName: user?.name,
                                  rollNo: user?.rollNo,
                                  subject: "Lecture Attendance",
                                  period: "Scheduled Session",
                                  date: new Date().toISOString().split('T')[0],
                                  whatsappDeepLink: notif.whatsappDeepLink
                                });
                              }}
                              className="btn-success"
                              style={{ padding: '0.3rem 0.6rem', fontSize: '0.72rem' }}
                            >
                              <MessageSquare size={12} /> View WhatsApp Alert
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '0.5rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Safe Logout Button */}
          <button
            onClick={openLogoutModal}
            className="btn-outline"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
            title="Safe sign out"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};
