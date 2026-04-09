const router = require("express").Router();

// Debug — will print exactly what the controller file exports
const ctrl = require("../contorllers/videoController");
console.log("Controller contents:", ctrl);
console.log("create is:", typeof ctrl.create);

router.get("/", ctrl.getAll);
router.post("/", ctrl.create);
router.delete("/:id", ctrl.remove);

module.exports = router;
