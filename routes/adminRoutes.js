const router = require("express").Router();
const { login } = require("../contorllers/adminController");

router.post("/login", login);

module.exports = router;
