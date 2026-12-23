const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

const authRoutes = require("./routes/auth");
const clothesRoutes = require("./routes/clothes");
const tryonRoutes = require("./routes/tryon");
const outfitsRoutes = require("./routes/outfits");

app.use("/api/auth", authRoutes);
app.use("/api/clothes", clothesRoutes);
app.use("/api/tryon", tryonRoutes);
app.use("/api/outfits", outfitsRoutes);

app.get("/api/health", (req, res) => res.json({ status: "OK", app: "StyleMirror" }));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 StyleMirror running at http://localhost:${PORT}`);
  console.log(`📁 Database: Local JSON files in ./data`);
});