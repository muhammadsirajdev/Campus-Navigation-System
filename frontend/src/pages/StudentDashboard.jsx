import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { formatDate, shortId } from '../constants';
import StatusBadge from '../components/StatusBadge';
import Message from '../components/Message';

export default function StudentDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getRequests()
      .then(setRequests)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">My Requests</h2>
        <Link to="/student/new" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded px-4 py-2 text-sm">+ New Request</Link>
      </div>
      <Message text={error} />

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-slate-500 border-b">
            <tr>
              <th className="py-2 pr-4">ID</th><th className="pr-4">Date</th><th className="pr-4">Category</th>
              <th className="pr-4">Description</th><th className="pr-4">Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r._id} className="border-b last:border-0">
                <td className="py-2 pr-4 font-mono whitespace-nowrap">{shortId(r._id)}</td>
                <td className="pr-4 whitespace-nowrap">{formatDate(r.date)}</td>
                <td className="pr-4">{r.category.name}</td>
                <td className="pr-4">{r.description}</td>
                <td className="pr-4"><StatusBadge status={r.status} /></td>
                <td><Link to={`/requests/${r._id}`} className="text-indigo-600 hover:underline">Details</Link></td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr><td colSpan="6" className="py-4 text-center text-slate-500">{loading ? 'Loading...' : 'No requests yet'}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
