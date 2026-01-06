let upload;
try {
  const multer = require("multer");
  const path = require("path");
  const fs = require("fs");

  // pastikan folder uploads ada (buat jika tidak ada)
  const uploadDir = path.join(__dirname, "../../uploads");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) =>
      cb(null, Date.now() + path.extname(file.originalname)),
  });

  const fileFilter = (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) cb(null, true);
    else cb(null, false);
  };

  upload = multer({ storage, fileFilter });
} catch (err) {
  // Jika multer tidak terpasang, tetap sediakan middleware fallback.
  const errorHandler = (req, res) =>
    res.status(500).json({
      message:
        "Missing dependency 'multer' atau gagal membuat folder 'uploads'. Jalankan 'cd backend && npm install' lalu restart server.",
    });
  const makeMiddleware = () => (req, res, next) => errorHandler(req, res);
  upload = {
    single: makeMiddleware,
    array: makeMiddleware,
    fields: makeMiddleware,
    any: makeMiddleware,
    none: makeMiddleware,
  };
}

module.exports = upload;
