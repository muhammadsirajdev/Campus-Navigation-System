const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required'] },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium' },
  date: {
    type: Date,
    default: Date.now },
  status: {
    type: String,
    enum: ['Submitted', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
    default: 'Submitted' },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Role',
    default: null },
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
