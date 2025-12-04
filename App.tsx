import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Rooms from './pages/Rooms';
import Residents from './pages/Residents';
import Payments from './pages/Payments';
import Complaints from './pages/Complaints';
import Visitors from './pages/Visitors';
import Notices from './pages/Notices';
import Leaves from './pages/Leaves';
import StaffMembers from './pages/StaffMembers';
import AIAssistant from './components/AIAssistant';
import { Role } from './types';

const ProtectedLayout = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Navbar />
        <main className="p-6">
           <Outlet />
        </main>
        {/* Show AI assistant for allowed roles. The assistant uses a safe in-browser fallback when no backend is configured. */}
        {user?.role !== Role.SECURITY && <AIAssistant />}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/residents" element={<Residents />} />
            <Route path="/staff" element={<StaffMembers />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/visitors" element={<Visitors />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/leaves" element={<Leaves />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;