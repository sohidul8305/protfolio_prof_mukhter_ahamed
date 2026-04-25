const cloudinary = require("../config/cloudinary");
const multer = require("multer");
const streamifier = require("streamifier");

const storage = multer.memoryStorage();
const upload = multer({ storage });

const uploadImage = (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file provided" });

  const stream = cloudinary.uploader.upload_stream(
    { folder: "islamic-scholar" },
    (error, result) => {
      if (error) return res.status(500).json({ message: error.message });
      res.json({ imageUrl: result.secure_url, publicId: result.public_id });
    },
  );
  streamifier.createReadStream(req.file.buffer).pipe(stream);
};

module.exports = { uploadImage, upload };
