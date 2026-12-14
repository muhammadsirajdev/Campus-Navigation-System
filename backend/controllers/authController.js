const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Public registration always creates a Student; Admin accounts come from seed.js
exports.register = async (req, res) => {
  const { name, email, password } = req.body ?? {};
  const user = await User.create({ name, email, password, role: 'Student' });
  res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
};

exports.login = async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  res.json({ token, user: { id: user._id, name: user.name, role: user.role } });
};
