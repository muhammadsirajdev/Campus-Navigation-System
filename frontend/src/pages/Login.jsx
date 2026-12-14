import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { homeRoute, useAuth } from '../AuthContext';
import Message from '../components/Message';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const registered = useLocation().state?.registered;
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(form.email, form.password);
      navigate(homeRoute(user));
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <section className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Login</h2>
      {registered && !error && <Message text="Registered successfully. Please log in." isError={false} />}
      <Message text={error} />

      <form onSubmit={submit} className="space-y-4">
        <input name="email" type="email" placeholder="Email" required value={form.email} onChange={change}
               className="w-full border rounded px-3 py-2" />
        <input name="password" type="password" placeholder="Password" required value={form.password} onChange={change}
               className="w-full border rounded px-3 py-2" />
        <button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded py-2">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="mt-4 text-sm text-center text-slate-600">
        New student? <Link to="/register" className="text-indigo-600 hover:underline">Register</Link>
      </p>
    </section>
  );
}
