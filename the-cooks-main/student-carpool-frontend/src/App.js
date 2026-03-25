import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { RideProvider } from './contexts/RideContext';
import { SocketProvider } from './contexts/SocketContext';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import DashboardPage from './pages/DashboardPage';
import FindRidesPage from './pages/FindRidesPage';
import CreateRidePage from './pages/CreateRidePage';
import MyRidesPage from './pages/MyRidesPage';
import RideDetailsPage from './pages/RideDetailsPage';
import ProfilePage from './pages/ProfilePage';
import EmergencyPage from './pages/EmergencyPage';
import ChatPage from './pages/ChatPage';

// Components
import PrivateRoute from './components/Common/PrivateRoute';
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';

import './styles/App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <SocketProvider>
          <RideProvider>
            <div className="App">
              <Navbar />
              <main className="main-content">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/verify-email" element={<VerifyEmailPage />} />

                  {/* Protected Routes */}
                  <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                  <Route path="/find-rides" element={<PrivateRoute><FindRidesPage /></PrivateRoute>} />
                  <Route path="/create-ride" element={<PrivateRoute><CreateRidePage /></PrivateRoute>} />
                  <Route path="/my-rides" element={<PrivateRoute><MyRidesPage /></PrivateRoute>} />
                  <Route path="/ride/:rideId" element={<PrivateRoute><RideDetailsPage /></PrivateRoute>} />
                  <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
                  <Route path="/emergency" element={<PrivateRoute><EmergencyPage /></PrivateRoute>} />
                  <Route path="/chat/:rideId" element={<PrivateRoute><ChatPage /></PrivateRoute>} />

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </RideProvider>
        </SocketProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
