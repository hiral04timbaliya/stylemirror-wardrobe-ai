const express = require("express");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const TRYON_FILE = path.join(__dirname, "..", "data", "tryons.json");
const SECRET = "stylemirror_secret_123";

function readTryOns() {
  try { return JSON.parse(fs.readFileSync(TRYON_FILE, "utf8")); } catch { return []; }
}
function writeTryOns(items) {
  fs.writeFileSync(TRYON_FILE, JSON.stringify(items, null, 2));
}

router.post("/save", (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Login required" });
    const decoded = jwt.verify(token, SECRET);

    const { clothingId, screenshotBase64 } = req.body;
    const items = readTryOns();
    const item = {
      _id: Date.now().toString(),
      user: decoded.id,
      clothing: clothingId || null,
      screenshotBase64,
      shareId: crypto.randomBytes(6).toString("hex"),
      createdAt: new Date().toISOString()
    };
    items.push(item);
    writeTryOns(items);
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/history", (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Login required" });
    const decoded = jwt.verify(token, SECRET);
    const items = readTryOns().filter(t => t.user === decoded.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;