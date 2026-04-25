const router = require("express").Router();
const {
  getAll,
  getOne,
  create,
  remove,
} = require("../contorllers/blogController");

router.get("/", getAll);
router.get("/:id", getOne);
router.post("/", create);
router.delete("/:id", remove);

module.exports = router;
