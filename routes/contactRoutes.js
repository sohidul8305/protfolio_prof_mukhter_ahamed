const express = require("express");
const router = express.Router();
const {
  sendMessage,
  listMessages,
  updateStatus,
  deleteMessage,
} = require("../contorllers/contactController");

// POST   /api/contact              — submit contact form (public)
// GET    /api/contact              — list all messages (admin)
// PATCH  /api/contact/:id/status   — mark read/replied (admin)
// DELETE /api/contact/:id          — delete message (admin)

router.post("/", sendMessage);
router.get("/", listMessages);
router.patch("/:id/status", updateStatus);
router.delete("/:id", deleteMessage);

module.exports = router;
