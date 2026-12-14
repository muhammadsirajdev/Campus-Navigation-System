import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import Message from '../components/Message';

// Creates a Student account (Admin accounts come from the backend's seed.js)
export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.register(form);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <section className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Register as Student</h2>
      <Message text={error} />

      <form onSubmit={submit} className="space-y-4">
        <input name="name" placeholder="Full name" required value={form.name} onChange={change}
               className="w-full border rounded px-3 py-2" />
        <input name="email" type="email" placeholder="Email" required value={form.email} onChange={change}
               className="w-full border rounded px-3 py-2" />
        <input name="password" type="password" placeholder="Password (min 6 characters)" required minLength="6"
               value={form.password} onChange={change} className="w-full border rounded px-3 py-2" />
        <button disabled={saving} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded py-2">
          Register
        </button>
      </form>

      <p className="mt-4 text-sm text-center text-slate-600">
        Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Login</Link>
      </p>
    </section>
  );
}
