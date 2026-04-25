const router = require("express").Router();
const { uploadImage, upload } = require("../contorllers/uploadController");

router.post("/", upload.single("image"), uploadImage);

module.exports = router;
