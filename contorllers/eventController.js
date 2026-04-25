const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");
const cloudinary = require("../config/cloudinary");

const getAll = async (req, res) => {
  try {
    const db = getDB();
    const events = await db
      .collection("events")
      .find()
      .sort({ startTime: 1 })
      .toArray();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const db = getDB();
    const doc = {
      title: req.body.title,
      description: req.body.description || "",
      imageUrl: req.body.imageUrl,
      publicId: req.body.publicId || "",
      startTime: new Date(req.body.startTime),
      endTime: new Date(req.body.endTime),
      location: req.body.location || "",
      createdAt: new Date(),
    };
    const result = await db.collection("events").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const db = getDB();
    const event = await db
      .collection("events")
      .findOne({ _id: new ObjectId(req.params.id) });
    if (!event) return res.status(404).json({ message: "Not found" });
    if (event.publicId) await cloudinary.uploader.destroy(event.publicId);
    await db
      .collection("events")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, remove };
