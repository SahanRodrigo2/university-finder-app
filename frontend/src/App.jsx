import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import store from './store';
import { logout } from './store/authSlice';
import apiClient from './utils/apiClient';

import MainLayout from './components/layout/MainLayout';
import LoadingSpinner from './components/common/LoadingSpinner';
import ErrorBoundary from './components/common/ErrorBoundary';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import StudentProfile from './pages/StudentProfile';
import Universities from './pages/Universities';
import UniversityDetailPage from './pages/UniversityDetailPage';
import Careers from './pages/Careers';
import Recommendations from './pages/Recommendations';
import CertificationsPage from './pages/CertificationsPage';
import CVGeneratorPage from './pages/CVGeneratorPage';
import MentorsListPage from './pages/MentorsListPage';
import MentorDetailPage from './pages/MentorDetailPage';
import SessionHistoryPage from './pages/SessionHistoryPage';
import CheckoutPage from './pages/CheckoutPage';
import CareerChatBot from './pages/CareerChatBot';
import InterviewPrep from './pages/InterviewPrep';
import JobInterviewAI from './pages/JobInterviewAI';
import UniversityHelperBot from './pages/UniversityHelperBot';
import UniversityRecommendations from './pages/UniversityRecommendations';
import CareerRecommendations from './pages/CareerRecommendations';
import CertificationRecommendations from './pages/CertificationRecommendations';

function AppRoutes() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    let isActive = true;

    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token) {
          try {
            await apiClient.get('/auth/me');
          } catch {
            if (isActive) {
              dispatch(logout());
            }
          }
        }
      } finally {
        if (isActive) {
          setIsInitialized(true);
        }
      }
    };

    initializeAuth();

    return () => {
      isActive = false;
    };
  }, [dispatch]);

  if (!isInitialized) {
    return <LoadingSpinner message="Loading..." />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" replace />}
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/student-profile" element={<StudentProfile />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:id" element={<UniversityDetailPage />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/cv-generator" element={<CVGeneratorPage />} />
          <Route path="/mentors" element={<MentorsListPage />} />
          <Route path="/mentor/:mentorId" element={<MentorDetailPage />} />
          <Route path="/sessions" element={<SessionHistoryPage />} />
          <Route path="/checkout/:sessionId" element={<CheckoutPage />} />
          <Route path="/chat/career" element={<CareerChatBot />} />
          <Route path="/chat/interview" element={<InterviewPrep />} />
          <Route path="/chat/job-interview" element={<JobInterviewAI />} />
          <Route path="/chat/university" element={<UniversityHelperBot />} />
          <Route path="/recommendations/universities" element={<UniversityRecommendations />} />
          <Route path="/recommendations/careers" element={<CareerRecommendations />} />
          <Route path="/recommendations/certifications" element={<CertificationRecommendations />} />
        </Route>

        <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover />
    </Router>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
    </Provider>
  );
}
