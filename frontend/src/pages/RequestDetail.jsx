import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { homeRoute, useAuth } from '../AuthContext';
import { STATUSES, shortId } from '../constants';
import StatusBadge from '../components/StatusBadge';
import Message from '../components/Message';

export default function RequestDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [request, setRequest] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getRequest(id).then(setRequest).catch((err) => setError(err.message));
  }, [id]);

  const step = request ? STATUSES.indexOf(request.status) : -1;

  return (
    <section className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
      <Link to={homeRoute(user)} className="text-sm text-indigo-600 hover:underline">&larr; Back</Link>
      <div className="mt-4"><Message text={error} /></div>

      {request && (
        <>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold font-mono">{shortId(request._id)}</h2>
            <StatusBadge status={request.status} />
          </div>

          {/* Status tracking: completed steps up to the current status */}
          <ol className="flex mb-8">
            {STATUSES.map((s, i) => (
              <li key={s} className="flex-1 text-center">
                <div className={`h-2 rounded-full mx-1 ${i <= step ? 'bg-indigo-600' : 'bg-slate-200'}`} />
                <span className={`text-xs ${s === request.status ? 'font-semibold' : ''} ${i > step ? 'text-slate-400' : ''}`}>{s}</span>
              </li>
            ))}
          </ol>

          <dl className="grid grid-cols-3 gap-y-3 text-sm">
            <dt className="text-slate-500">Submitted by</dt><dd className="col-span-2">{request.user.name} ({request.user.email})</dd>
            <dt className="text-slate-500">Date</dt><dd className="col-span-2">{new Date(request.date).toLocaleString()}</dd>
            <dt className="text-slate-500">Category</dt><dd className="col-span-2">{request.category.name}</dd>
            <dt className="text-slate-500">Priority</dt><dd className="col-span-2">{request.priority}</dd>
            <dt className="text-slate-500">Assigned to</dt><dd className="col-span-2">{request.assignedTo?.name ?? 'Not assigned yet'}</dd>
            <dt className="text-slate-500">Description</dt><dd className="col-span-2 whitespace-pre-line">{request.description}</dd>
          </dl>
        </>
      )}
    </section>
  );
}
