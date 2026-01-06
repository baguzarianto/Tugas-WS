const db = require("../config/db");

exports.getAll = (callback) => {
  const sql = `
    SELECT menu.*, kategori.nama_kategori
    FROM menu
    JOIN kategori ON menu.id_kategori = kategori.id
    ORDER BY menu.created_at DESC
  `;
  db.query(sql, callback);
};

exports.create = (data, callback) => {
  const sql = `
    INSERT INTO menu 
    (nama_menu, harga, deskripsi, id_kategori, gambar)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      data.nama_menu,
      data.harga,
      data.deskripsi,
      data.id_kategori,
      data.gambar || null
    ],
    callback
  );
};

// UPDATE dinamis (hanya field yang ada di object data)
exports.update = (id, data, callback) => {
  const fields = [];
  const params = [];

  for (const key in data) {
    fields.push(`${key} = ?`);
    params.push(data[key]);
  }

  if (fields.length === 0) {
    return callback(new Error("Tidak ada field untuk diupdate"));
  }

  const sql = `UPDATE menu SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);

  db.query(sql, params, callback);
};

exports.delete = (id, callback) => {
  db.query("DELETE FROM menu WHERE id = ?", [id], callback);
};
