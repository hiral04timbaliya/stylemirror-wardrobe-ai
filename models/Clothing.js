const mongoose = require("mongoose");

const clothingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: "Top" },
  color: { type: String, default: "blue" },
  imageBase64: { type: String, required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

module.exports = mongoose.model("Clothing", clothingSchema);