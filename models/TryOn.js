const mongoose = require("mongoose");

const tryOnSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  clothing: { type: mongoose.Schema.Types.ObjectId, ref: "Clothing" },
  screenshotBase64: { type: String, required: true },
  shareId: { type: String, unique: true },
}, { timestamps: true });

module.exports = mongoose.model("TryOn", tryOnSchema);