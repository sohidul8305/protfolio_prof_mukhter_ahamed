const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");
const cloudinary = require("../config/cloudinary");

const getAll = async (req, res) => {
  try {
    const db = getDB();
    const filter =
      req.query.category && req.query.category !== "all"
        ? { category: req.query.category }
        : {};
    const items = await db
      .collection("gallery")
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const db = getDB();
    const doc = {
      title: req.body.title,
      imageUrl: req.body.imageUrl,
      publicId: req.body.publicId || "",
      category: req.body.category,
      createdAt: new Date(),
    };
    const result = await db.collection("gallery").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const db = getDB();
    const item = await db
      .collection("gallery")
      .findOne({ _id: new ObjectId(req.params.id) });
    if (!item) return res.status(404).json({ message: "Not found" });
    if (item.publicId) await cloudinary.uploader.destroy(item.publicId);
    await db
      .collection("gallery")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, remove };
