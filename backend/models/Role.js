const mongoose = require('mongoose');

// Service roles created by the admin (e.g. Staff, Accounts, Examination) that requests are assigned to
const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Role name is required'],
    unique: true,
    trim: true },
});

module.exports = mongoose.model('Role', roleSchema);
