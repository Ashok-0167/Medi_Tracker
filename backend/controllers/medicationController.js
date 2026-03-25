const Medication = require("../models/Medication");

exports.addMedication = async (req, res) => {
  const med = await Medication.create({ userId: req.user, ...req.body });
  res.json(med);
};

exports.getMedications = async (req, res) => {
  const meds = await Medication.find({ userId: req.user });
  res.json(meds);
};
