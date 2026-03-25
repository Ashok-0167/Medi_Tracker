const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  name: String,
  dosage: String,
  time: String,
}, { timestamps: true });

module.exports = mongoose.model("Medication", medicationSchema);
