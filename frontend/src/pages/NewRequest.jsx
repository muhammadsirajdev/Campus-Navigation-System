import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { PRIORITIES } from '../constants';
import Message from '../components/Message';

export default function NewRequest() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ category: '', description: '', priority: 'Medium' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getCategories().then(setCategories).catch((err) => setError(err.message));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const created = await api.createRequest(form);
      navigate(`/requests/${created._id}`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <section className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">New Request</h2>
      <Message text={error} />

      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="text-sm text-slate-600">Category</span>
          <select name="category" required value={form.category} onChange={change} className="mt-1 w-full border rounded px-3 py-2">
            <option value="">Select category</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </label>

        <label className="block">
          <span className="text-sm text-slate-600">Description</span>
          <textarea name="description" rows="4" required placeholder="Describe the problem"
                    value={form.description} onChange={change} className="mt-1 w-full border rounded px-3 py-2" />
        </label>

        <label className="block">
          <span className="text-sm text-slate-600">Priority</span>
          <select name="priority" value={form.priority} onChange={change} className="mt-1 w-full border rounded px-3 py-2">
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>

        <div className="flex gap-2">
          <button disabled={saving} className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded py-2">
            Submit Request
          </button>
          <Link to="/student" className="px-4 py-2 border rounded text-center">Cancel</Link>
        </div>
      </form>
    </section>
  );
}
