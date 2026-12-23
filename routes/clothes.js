const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const CLOTHES_FILE = path.join(__dirname, "..", "data", "clothes.json");

function readClothes() {
  try { return JSON.parse(fs.readFileSync(CLOTHES_FILE, "utf8")); } catch { return []; }
}
function writeClothes(clothes) {
  fs.writeFileSync(CLOTHES_FILE, JSON.stringify(clothes, null, 2));
}

router.get("/", (req, res) => {
  res.json(readClothes().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

router.post("/upload", (req, res) => {
  try {
    const { name, category, color, imageBase64 } = req.body;
    if (!name || !imageBase64) return res.status(400).json({ error: "Name and image required" });

    const clothes = readClothes();
    const item = {
      _id: Date.now().toString(),
      name, category: category || "Top", color: color || "blue",
      imageBase64,
      createdAt: new Date().toISOString()
    };
    clothes.push(item);
    writeClothes(clothes);
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;