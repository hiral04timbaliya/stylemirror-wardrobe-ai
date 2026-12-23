const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  height: { type: Number, default: 170 },
  weight: { type: Number, default: 65 },
  skinTone: { type: String, default: "medium" },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);