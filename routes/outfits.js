const express = require("express");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const OUTFITS_FILE = path.join(__dirname, "..", "data", "outfits.json");
const SECRET = "stylemirror_secret_123";

function readOutfits() {
  try { return JSON.parse(fs.readFileSync(OUTFITS_FILE, "utf8")); } catch { return []; }
}
function writeOutfits(items) {
  fs.writeFileSync(OUTFITS_FILE, JSON.stringify(items, null, 2));
}

function getUser(req) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return null;
  try { return jwt.verify(token, SECRET).id; } catch { return null; }
}

router.post("/save", (req, res) => {
  try {
    const userId = getUser(req);
    if (!userId) return res.status(401).json({ error: "Login required" });
    const { name, top, bottom, accessory, occasion, size, colorScore } = req.body;

    const items = readOutfits();
    const item = {
      _id: Date.now().toString(),
      user: userId, name: name || "My Outfit",
      top, bottom, accessory, occasion, size, colorScore,
      createdAt: new Date().toISOString()
    };
    items.push(item);
    writeOutfits(items);
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/history", (req, res) => {
  try {
    const userId = getUser(req);
    if (!userId) return res.status(401).json({ error: "Login required" });
    const items = readOutfits().filter(o => o.user === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id", (req, res) => {
  try {
    const userId = getUser(req);
    if (!userId) return res.status(401).json({ error: "Login required" });
    let items = readOutfits();
    items = items.filter(o => !(o._id === req.params.id && o.user === userId));
    writeOutfits(items);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;