import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { NEXT_STATUS, STATUSES, formatDate, shortId } from '../constants';
import StatusBadge from '../components/StatusBadge';
import Message from '../components/Message';

// Assign: pick the service role that will handle a Submitted request
function AssignControl({ roles, onAssign }) {
  const [roleId, setRoleId] = useState('');
  const selected = roleId || roles[0]?._id || '';

  return (
    <div className="flex gap-1">
      <select value={selected} onChange={(e) => setRoleId(e.target.value)} className="border rounded px-2 py-1 text-xs">
        {roles.map((r) => <option key={r._id} value={r._id}>{r.name}</option>)}
      </select>
      <button onClick={() => onAssign(selected)} className="bg-amber-500 hover:bg-amber-600 text-white rounded px-2 py-1 text-xs">
        Assign
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState([]);
  const [categories, setCategories] = useState([]);
  const [roles, setRoles] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [message, setMessage] = useState(null);

  const showMessage = (text, isError = false) => {
    setMessage({ text, isError });
    setTimeout(() => setMessage(null), 3000);
  };

  // Requests and statistics change after every update, so they are reloaded together
  const loadRequests = () =>
    Promise.all([api.getRequests(), api.getUnresolvedStats()])
      .then(([requests, stats]) => {
        setRequests(requests);
        setStats(stats);
      })
      .catch((err) => showMessage(err.message, true));

  useEffect(() => {
    Promise.all([api.getCategories(), api.getRoles()])
      .then(([categories, roles]) => {
        setCategories(categories);
        setRoles(roles);
      })
      .catch((err) => showMessage(err.message, true));
    loadRequests();
  }, []);

  const update = async (id, changes) => {
    try {
      const updated = await api.updateRequest(id, changes);
      showMessage(`Request is now ${updated.status}`);
      loadRequests();
    } catch (err) {
      showMessage(err.message, true);
    }
  };

  const assign = (id, roleId) => {
    if (!roleId) return showMessage('No service roles exist yet', true);
    update(id, { status: 'Assigned', assignedTo: roleId });
  };

  const filtered = requests.filter(
    (r) => (!categoryFilter || r.category._id === categoryFilter) && (!statusFilter || r.status === statusFilter),
  );
  const statusCounts = STATUSES.map((status) => ({ status, count: requests.filter((r) => r.status === status).length }));

  return (
    <>
      <div className="mb-2"><Message text={message?.text} isError={message?.isError} /></div>

      {/* Basic statistics */}
      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Requests by Status</h2>
          <ul className="space-y-2 text-sm">
            {statusCounts.map((s) => (
              <li key={s.status} className="flex justify-between border-b last:border-0 pb-1">
                <StatusBadge status={s.status} /><span className="font-semibold">{s.count}</span>
              </li>
            ))}
            <li className="flex justify-between pt-1"><span>Total</span><span className="font-semibold">{requests.length}</span></li>
          </ul>
        </section>

        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Unresolved by Category</h2>
          <ul className="space-y-2 text-sm">
            {stats.map((s) => (
              <li key={s.category} className="flex justify-between border-b last:border-0 pb-1">
                <span>{s.category}</span><span className="font-semibold">{s.count}</span>
              </li>
            ))}
            {stats.length === 0 && <li className="text-slate-500">No unresolved requests</li>}
          </ul>
        </section>
      </div>

      <section className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold">All Requests</h2>

          {/* Filters */}
          <div className="flex gap-2 text-sm">
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="border rounded px-3 py-2">
              <option value="">All categories</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border rounded px-3 py-2">
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-slate-500 border-b">
              <tr>
                <th className="py-2 pr-4">ID</th><th className="pr-4">Date</th><th className="pr-4">Student</th><th className="pr-4">Category</th>
                <th className="pr-4">Description</th><th className="pr-4">Priority</th><th className="pr-4">Status</th>
                <th className="pr-4">Assigned To</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const next = NEXT_STATUS[r.status];
                return (
                  <tr key={r._id} className="border-b last:border-0 align-top">
                    <td className="py-2 pr-4 font-mono whitespace-nowrap">
                      <Link to={`/requests/${r._id}`} className="text-indigo-600 hover:underline">{shortId(r._id)}</Link>
                    </td>
                    <td className="py-2 pr-4 whitespace-nowrap">{formatDate(r.date)}</td>
                    <td className="py-2 pr-4">{r.user.name}</td>
                    <td className="py-2 pr-4">{r.category.name}</td>
                    <td className="py-2 pr-4">{r.description}</td>
                    <td className="py-2 pr-4">{r.priority}</td>
                    <td className="py-2 pr-4"><StatusBadge status={r.status} /></td>
                    <td className="py-2 pr-4">{r.assignedTo?.name ?? '-'}</td>
                    <td className="py-2">
                      {r.status === 'Submitted' ? (
                        <AssignControl roles={roles} onAssign={(roleId) => assign(r._id, roleId)} />
                      ) : next && (
                        // Update status: move to the next workflow step
                        <button onClick={() => update(r._id, { status: next })}
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded px-2 py-1 text-xs whitespace-nowrap">
                          Mark {next}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan="9" className="py-4 text-center text-slate-500">No requests</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
