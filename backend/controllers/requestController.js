const ServiceRequest = require('../models/ServiceRequest');
const Category = require('../models/Category');
const Role = require('../models/Role');

// Workflow: each status may only move to the next one
const NEXT_STATUS = {
  Submitted: 'Assigned',
  Assigned: 'In Progress',
  'In Progress': 'Resolved',
  Resolved: 'Closed',
};

const POPULATE = [
  { path: 'user', select: 'name email' },
  { path: 'category', select: 'name' },
  { path: 'assignedTo', select: 'name' },
];

// Student: creates a request; owner and status are always set by the server
exports.createRequest = async (req, res) => {
  const { category, description, priority } = req.body ?? {};
  if (category && !(await Category.exists({ _id: category }))) {
    return res.status(400).json({ error: 'Category does not exist' });
  }
  const request = await ServiceRequest.create({ user: req.user.id, category, description, priority });
  res.status(201).location(`/api/requests/${request._id}`).json(request);
};

// Student sees only own requests; Admin sees all
exports.getAllRequests = async (req, res) => {
  const filter = req.user.role === 'Student' ? { user: req.user.id } : {};
  const requests = await ServiceRequest.find(filter).sort({ date: -1 }).populate(POPULATE);
  res.json(requests);
};

exports.getRequestById = async (req, res) => {
  const request = await ServiceRequest.findById(req.params.id).populate(POPULATE);
  if (!request) return res.status(404).json({ error: 'Request not found' });
  if (req.user.role === 'Student' && !request.user._id.equals(req.user.id)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  res.json(request);
};

// Admin: updates, assigns to a role and moves the request through the workflow
exports.updateRequest = async (req, res) => {
  const request = await ServiceRequest.findById(req.params.id);
  if (!request) return res.status(404).json({ error: 'Request not found' });

  const { status, assignedTo, priority, category, description } = req.body ?? {};

  if (assignedTo !== undefined && !(await Role.exists({ _id: assignedTo }))) {
    return res.status(400).json({ error: 'Assigned role does not exist' });
  }
  if (category !== undefined && !(await Category.exists({ _id: category }))) {
    return res.status(400).json({ error: 'Category does not exist' });
  }
  if (status !== undefined && status !== request.status) {
    if (NEXT_STATUS[request.status] !== status) {
      return res.status(409).json({ error: `Cannot change status from '${request.status}' to '${status}'` });
    }
    if (status === 'Assigned' && !(assignedTo ?? request.assignedTo)) {
      return res.status(400).json({ error: 'assignedTo is required to set status to Assigned' });
    }
  }

  // Only the supplied fields change
  const changes = Object.entries({ status, assignedTo, priority, category, description })
    .filter(([, value]) => value !== undefined);
  request.set(Object.fromEntries(changes));
  await request.save();
  res.json(await request.populate(POPULATE));
};

exports.deleteRequest = async (req, res) => {
  const request = await ServiceRequest.findByIdAndDelete(req.params.id);
  if (!request) return res.status(404).json({ error: 'Request not found' });
  res.status(204).end();
};

// Aggregation: number of unresolved requests in each category
exports.getUnresolvedByCategory = async (req, res) => {
  const stats = await ServiceRequest.aggregate([
    { $match: { status: { $nin: ['Resolved', 'Closed'] } } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'category' } },
    { $project: { _id: 0, category: { $arrayElemAt: ['$category.name', 0] }, count: 1 } },
    { $sort: { count: -1 } },
  ]);
  res.json(stats);
};
