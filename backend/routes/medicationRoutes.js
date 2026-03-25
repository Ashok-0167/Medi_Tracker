const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { addMedication, getMedications } = require("../controllers/medicationController");

router.get("/", auth, getMedications);
router.post("/", auth, addMedication);

module.exports = router;
