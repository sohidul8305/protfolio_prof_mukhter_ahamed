const express = require("express");
const router = express.Router();
const {
  getAll,
  getGrouped,
  getOne,
  create,
  update,
  remove,
} = require("../contorllers/videoController");

router.get("/grouped", getGrouped);
router.get("/", getAll);
router.get("/:id", getOne);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

module.exports = router;
