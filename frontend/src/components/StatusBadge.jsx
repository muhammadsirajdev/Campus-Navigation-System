const STATUS_COLORS = {
  Submitted: 'bg-slate-200 text-slate-700',
  Assigned: 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  Resolved: 'bg-green-100 text-green-800',
  Closed: 'bg-slate-700 text-white',
};

// Coloured label for a request status
export default function StatusBadge({ status }) {
  return <span className={`px-2 py-0.5 rounded text-xs whitespace-nowrap ${STATUS_COLORS[status]}`}>{status}</span>;
}
