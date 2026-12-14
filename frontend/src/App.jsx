import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import NewRequest from './pages/NewRequest';
import RequestDetail from './pages/RequestDetail';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="bg-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Smart Campus Services</h1>
          {user && (
            <div className="flex items-center gap-4">
              <span className="text-sm">{user.name} ({user.role})</span>
              <button onClick={logout} className="bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded text-sm">Logout</button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student" element={<ProtectedRoute role="Student"><StudentDashboard /></ProtectedRoute>} />
          <Route path="/student/new" element={<ProtectedRoute role="Student"><NewRequest /></ProtectedRoute>} />
          <Route path="/requests/:id" element={<ProtectedRoute><RequestDetail /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="Admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/student" replace />} />
        </Routes>
      </main>
    </>
  );
}
