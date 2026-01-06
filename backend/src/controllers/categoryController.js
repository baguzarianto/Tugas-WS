const Category = require('../models/categoryModel');

exports.getAll = (req, res) => {
  Category.getAll((err, result) => {
    if (err) throw err;
    res.json(result);
  });
};

exports.create = (req, res) => {
  Category.create(req.body, err => {
    if (err) throw err;
    res.json({ message: 'Category created' });
  });
};

exports.update = (req, res) => {
  Category.update(req.params.id, req.body, err => {
    if (err) throw err;
    res.json({ message: 'Category updated' });
  });
};

exports.delete = (req, res) => {
  Category.delete(req.params.id, err => {
    if (err) throw err;
    res.json({ message: 'Category deleted' });
  });
};
