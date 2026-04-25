const express = require("express");
const router = express.Router();
const {
  getAll,
  create,
  updateStatus,
  remove,
} = require("../contorllers/meetController");

router.get("/", getAll); // GET  /api/meet  — admin: all applications
router.post("/", create); // POST /api/meet  — public: submit application
router.patch("/:id", updateStatus); // PATCH /api/meet/:id — admin: update status
router.delete("/:id", remove); // DELETE /api/meet/:id — admin: delete

module.exports = router;
