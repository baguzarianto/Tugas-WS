const User = require("../models/userModel");

exports.getAllAdmins = (req, res) => {
  User.getAll((err, result) => {
    if (err) {
      return res.status(500).json({ message: "Gagal mengambil data admin" });
    }
    res.json(result);
  });
};
