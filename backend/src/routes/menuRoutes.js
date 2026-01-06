const express = require("express");
const router = express.Router();
const controller = require("../controllers/menuController");
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// SEMUA MENU 
router.get("/", auth, controller.getAll);
router.post("/", auth, upload.single("gambar"), controller.create);
router.put("/:id", auth, upload.single("gambar"), controller.update);
router.delete("/:id", auth, controller.delete);

module.exports = router;


