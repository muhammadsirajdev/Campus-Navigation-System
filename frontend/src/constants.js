export const STATUSES = ['Submitted', 'Assigned', 'In Progress', 'Resolved', 'Closed'];

// Workflow: each status may only move to the next one (same rule as the API)
export const NEXT_STATUS = {
  Submitted: 'Assigned',
  Assigned: 'In Progress',
  'In Progress': 'Resolved',
  Resolved: 'Closed',
};

export const PRIORITIES = ['Low', 'Medium', 'High'];

// Short display id, e.g. REQ-0127F7
export const shortId = (id) => `REQ-${id.slice(-6).toUpperCase()}`;

export const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
