const db = require('../config/db');

exports.getAll = callback => {
  db.query('SELECT * FROM kategori', callback);
};

exports.create = (data, callback) => {
  db.query('INSERT INTO kategori SET ?', data, callback);
};

exports.update = (id, data, callback) => {
  db.query('UPDATE kategori SET ? WHERE id = ?', [data, id], callback);
};

exports.delete = (id, callback) => {
  db.query('DELETE FROM kategori WHERE id = ?', [id], callback);
};
