const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

const getAll = async (req, res) => {
  try {
    const db = getDB();
    const categories = await db
      .collection("categories")
      .find()
      .sort({ order: 1, createdAt: -1 })
      .toArray();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const db = getDB();
    const doc = {
      name: req.body.name,
      slug: req.body.name.toLowerCase().replace(/\s+/g, "-"),
      order: req.body.order || 0,
      createdAt: new Date(),
    };
    const result = await db.collection("categories").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const db = getDB();
    await db
      .collection("categories")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, remove };
