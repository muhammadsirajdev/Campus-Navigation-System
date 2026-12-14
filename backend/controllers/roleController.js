const Role = require('../models/Role');

exports.createRole = async (req, res) => {
  const role = await Role.create({ name: req.body?.name });
  res.status(201).location(`/api/roles/${role._id}`).json(role);
};

exports.getRoles = async (req, res) => {
  res.json(await Role.find().sort({ name: 1 }));
};
