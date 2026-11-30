import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { MarqueeTicker } from './components/MarqueeTicker';
import { SafeLogoutModal } from './components/SafeLogoutModal';
import { WatermarkCrest } from './components/WatermarkCrest';
import { WhatsAppModal } from './components/WhatsAppModal';
import { LoginScreen } from './components/LoginScreen';

import { StudentDashboard } from './portals/student/StudentDashboard';
import { FacultyDashboard } from './portals/faculty/FacultyDashboard';
import { CoordinatorDashboard } from './portals/coordinator/CoordinatorDashboard';
import { HodDashboard } from './portals/hod/HodDashboard';

function MainApp() {
  const { user, role, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [whatsAppModalData, setWhatsAppModalData] = useState(null);

  // If unauthenticated or no active session, strictly display the unified login screen
  if (!isAuthenticated || !user) {
    return <LoginScreen />;
  }

  const handleNavigateNotice = () => {
    if (role === 'student') {
      setActiveTab('notices');
    }
  };

  return (
    <div className="app-container">
      {/* Background Subtle Watermark Crest Across Portals */}
      <WatermarkCrest />

      {/* Interactive Top Navbar with active session details and safe logout */}
      <Navbar onOpenWhatsApp={(data) => setWhatsAppModalData(data)} />

      {/* Dedicated Role-Isolated Portal Container */}
      <main className="main-content">
        {role === 'student' && (
          <StudentDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onTriggerWhatsApp={(alert) => setWhatsAppModalData(alert)}
          />
        )}

        {role === 'faculty' && (
          <FacultyDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onOpenWhatsAppAlert={(alert) => setWhatsAppModalData(alert)}
          />
        )}

        {role === 'coordinator' && (
          <CoordinatorDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
          />
        )}

        {role === 'hod' && (
          <HodDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
          />
        )}
      </main>

      {/* Bottom Live Moving Announcement Marquee Ticker */}
      <MarqueeTicker onNavigateNotice={handleNavigateNotice} />

      {/* Safe Sign-Out Confirmation Modal */}
      <SafeLogoutModal />

      {/* WhatsApp Automated Absent Alert Modal */}
      {whatsAppModalData && (
        <WhatsAppModal 
          alertData={whatsAppModalData} 
          onClose={() => setWhatsAppModalData(null)} 
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
