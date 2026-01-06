const db = require("../config/db");

exports.findByEmail = (email, callback) => {
  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    callback // ✅ FIX
  );
};

exports.getAll = (callback) => {
  db.query(
    "SELECT id, nama, email, role FROM users WHERE role = 'admin'",
    callback
  );
};
