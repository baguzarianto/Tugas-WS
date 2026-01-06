const Menu = require("../models/menuModel");
const fs = require("fs");
const path = require("path");

// GET ALL MENU
exports.getAll = (req, res) => {
  Menu.getAll((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// CREATE MENU
exports.create = (req, res) => {
  const { nama_menu, harga, deskripsi, id_kategori } = req.body;
  const gambar = req.file ? req.file.filename : null;

  const data = {
    nama_menu,
    harga,
    deskripsi,
    id_kategori,
    gambar,
  };

  Menu.create(data, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Menu berhasil ditambahkan" });
  });
};

// UPDATE MENU (hanya field yang dikirim)
exports.update = (req, res) => {
  const menuId = req.params.id;
  const data = {};

  // Tambahkan field hanya kalau ada di req.body
  if (req.body.nama_menu) data.nama_menu = req.body.nama_menu;
  if (req.body.harga) data.harga = req.body.harga;
  if (req.body.deskripsi) data.deskripsi = req.body.deskripsi;
  if (req.body.id_kategori) data.id_kategori = req.body.id_kategori;

  // Kalau ada file baru, update gambar
  if (req.file) data.gambar = req.file.filename;

  Menu.update(menuId, data, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Menu berhasil diupdate" });
  });
};

// DELETE MENU
exports.delete = (req, res) => {
  const menuId = req.params.id;

  Menu.delete(menuId, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Menu berhasil dihapus" });
  });
};
