const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

const getAll = async (req, res) => {
  try {
    const db = getDB();
    const videos = await db
      .collection("videos")
      .find()
      .sort({ createdAt: -1 })
      .toArray();
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const db = getDB();
    const doc = {
      title: req.body.title,
      youtubeUrl: req.body.youtubeUrl,
      description: req.body.description || "",
      createdAt: new Date(),
    };
    const result = await db.collection("videos").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const db = getDB();
    await db
      .collection("videos")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, remove };
