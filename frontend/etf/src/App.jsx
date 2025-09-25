import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './stores/useStore';
import Navbar from './components/Navbar';
import Login from './components/Login';
import EtfList from './components/EtfList';
import PortfolioList from './components/PortfolioList';
import PortfolioDetail from './components/PortfolioDetail';
import UserProfile from './components/UserProfile';
import UserManagement from './components/UserManagement';
import NotFound from './components/NotFound';
import './App.css';

function App() {
  const { user, isAuthenticated, authLoading, checkAuth, logout } = useStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (authLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Login />;
  }

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={logout} />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Navigate to="/etfs" replace />} />
            <Route path="/etfs" element={<EtfList />} />
            <Route path="/portfolios" element={<PortfolioList />} />
            <Route path="/portfolios/:id" element={<PortfolioDetail />} />
            <Route path="/profile" element={<UserProfile />} />
            {user.role === 'ADMIN' && (
              <Route path="/users" element={<UserManagement />} />
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;