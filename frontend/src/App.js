import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Login from './components/Login';
import ExamForm from './components/ExamForm';
import ExamList from './components/ExamList';
import Notification from './components/Notification';
import { examAPI, authAPI } from './services/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [exams, setExams] = useState([]);
  const [editingExam, setEditingExam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  // Check authentication on mount
  useEffect(() => {
    checkAuth();
  }, []);

  // Fetch exams when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchExams();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        // Verify token with backend
        const response = await authAPI.verify();
        if (response.success) {
          setIsAuthenticated(true);
          setUser(JSON.parse(userData));
        } else {
          // Token invalid, clear storage
          handleLogout();
        }
      } catch (error) {
        // Token invalid or expired
        handleLogout();
      }
    }
    setAuthLoading(false);
  };

  const fetchExams = async () => {
    try {
      setLoading(true);
      const response = await examAPI.getAllExams();
      if (response.success) {
        setExams(response.data);
      }
    } catch (error) {
      showNotification('Error fetching exams: ' + (error.response?.data?.message || error.message), 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (credentials) => {
    try {
      setLoading(true);
      const response = await authAPI.login(credentials);
      if (response.success) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setUser(response.data.user);
        setIsAuthenticated(true);
        showNotification('Login successful! Welcome back!', 'success');
        return true;
      }
    } catch (error) {
      showNotification(error.response?.data?.message || 'Login failed. Please check your credentials.', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.register(userData);
      if (response.success) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setUser(response.data.user);
        setIsAuthenticated(true);
        showNotification('Registration successful! Welcome!', 'success');
        return true;
      }
    } catch (error) {
      showNotification(error.response?.data?.message || 'Registration failed. Please try again.', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
    setExams([]);
    showNotification('Logged out successfully', 'info');
  };

  const handleAddExam = async (examData) => {
    try {
      setLoading(true);
      const response = await examAPI.addExam(examData);
      if (response.success) {
        showNotification('Exam added successfully!', 'success');
        await fetchExams();
        return true;
      }
    } catch (error) {
      showNotification(error.response?.data?.message || 'Error adding exam', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateExam = async (id, examData) => {
    try {
      setLoading(true);
      const response = await examAPI.updateExam(id, examData);
      if (response.success) {
        showNotification('Exam updated successfully!', 'success');
        setEditingExam(null);
        await fetchExams();
        return true;
      }
    } catch (error) {
      showNotification(error.response?.data?.message || 'Error updating exam', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteExam = async (id) => {
    if (!window.confirm('Are you sure you want to delete this exam record?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await examAPI.deleteExam(id);
      if (response.success) {
        showNotification('Exam deleted successfully!', 'success');
        await fetchExams();
      }
    } catch (error) {
      showNotification(error.response?.data?.message || 'Error deleting exam', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (exam) => {
    setEditingExam(exam);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExam(null);
  };

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="App">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="App">
        <Notification notification={notification} />
        <Login
          onLogin={handleLogin}
          onRegister={handleRegister}
          loading={loading}
        />
      </div>
    );
  }

  // Show main app if authenticated
  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <div className="header-content">
            <div>
              <h1>📚 Exam Evaluation System</h1>
              <p>Manage student exam records efficiently</p>
            </div>
            <div className="user-info">
              <span className="welcome-text">Welcome, {user?.username || 'User'}!</span>
              <button className="btn btn-secondary btn-logout" onClick={handleLogout}>
                🚪 Logout
              </button>
            </div>
          </div>
        </header>

        <Notification notification={notification} />

        <ExamForm
          onSubmit={editingExam ? (data) => handleUpdateExam(editingExam._id, data) : handleAddExam}
          editingExam={editingExam}
          onCancel={handleCancelEdit}
          loading={loading}
        />

        <ExamList
          exams={exams}
          onEdit={handleEditClick}
          onDelete={handleDeleteExam}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
