const express = require("express");
const router = express.Router();
const {
  getAll,
  create,
  updateStatus,
  remove,
} = require("../contorllers/counselingController");

router.get("/", getAll); // GET  /api/counseling  — admin: all bookings
router.post("/", create); // POST /api/counseling  — public: submit booking
router.patch("/:id", updateStatus); // PATCH /api/counseling/:id — admin: status
router.delete("/:id", remove); // DELETE /api/counseling/:id — admin: delete

module.exports = router;
