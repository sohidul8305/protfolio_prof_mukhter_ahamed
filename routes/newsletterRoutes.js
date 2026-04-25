const express = require("express");
const router = express.Router();
const {
  subscribe,
  listSubscribers,
  unsubscribe,
} = require("../contorllers/NewsLetterController");

// POST   /api/newsletter          — subscribe
// GET    /api/newsletter          — list subscribers (admin)
// DELETE /api/newsletter/:email   — unsubscribe

router.post("/", subscribe);
router.get("/", listSubscribers);
router.delete("/:email", unsubscribe);

module.exports = router;
