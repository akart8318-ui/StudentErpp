import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('srgi_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('srgi_role') || null;
  });

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('srgi_user', JSON.stringify(user));
      localStorage.setItem('srgi_role', user.role);
      setRole(user.role);
    } else {
      localStorage.removeItem('srgi_user');
      localStorage.removeItem('srgi_role');
      setRole(null);
    }
  }, [user]);

  const login = async (selectedRole, identifier = '', password = '') => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: selectedRole, identifier, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        setRole(data.user.role);
        return { success: true, user: data.user };
      } else {
        return { success: false, message: data.message || 'Invalid credentials. Please verify your ID and password.' };
      }
    } catch (err) {
      return { success: false, message: 'Unable to reach the server. Please check your network connection.' };
    }
  };

  const openLogoutModal = () => setShowLogoutModal(true);
  const closeLogoutModal = () => setShowLogoutModal(false);

  const confirmLogout = () => {
    setUser(null);
    setRole(null);
    setShowLogoutModal(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated: !!user,
        login,
        openLogoutModal,
        closeLogoutModal,
        confirmLogout,
        showLogoutModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
