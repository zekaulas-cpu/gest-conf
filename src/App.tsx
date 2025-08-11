import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { AuthForm } from './components/AuthForm';
import { Dashboard } from './pages/Dashboard';
import { Success } from './pages/Success';

function App() {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = React.useState<'login' | 'signup'>('login');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthForm
                mode={authMode}
                onToggleMode={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
              />
            )
          }
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/" replace />}
        />
        <Route
          path="/success"
          element={user ? <Success /> : <Navigate to="/" replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;
