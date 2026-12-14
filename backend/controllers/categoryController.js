const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
  res.json(await Category.find().sort({ name: 1 }));
};
