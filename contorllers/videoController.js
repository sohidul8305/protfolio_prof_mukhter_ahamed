const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

const getAll = async (req, res) => {
  try {
    const db = getDB();
    const filter = {};
    if (req.query.category) filter.categoryId = req.query.category;
    const videos = await db
      .collection("videos")
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getGrouped = async (req, res) => {
  try {
    const db = getDB();
    const categories = await db
      .collection("categories")
      .find()
      .sort({ order: 1 })
      .toArray();
    const grouped = await Promise.all(
      categories.map(async (cat) => {
        const videos = await db
          .collection("videos")
          .find({ categoryId: cat._id.toString() })
          .sort({ createdAt: -1 })
          .toArray();
        return { ...cat, videos };
      }),
    );
    const categorizedIds = categories.map((c) => c._id.toString());
    const uncategorized = await db
      .collection("videos")
      .find({ categoryId: { $nin: categorizedIds } })
      .sort({ createdAt: -1 })
      .toArray();
    if (uncategorized.length > 0)
      grouped.push({ _id: null, name: "General", videos: uncategorized });
    res.json(grouped);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getOne = async (req, res) => {
  try {
    const db = getDB();
    const video = await db
      .collection("videos")
      .findOne({ _id: new ObjectId(req.params.id) });
    if (!video) return res.status(404).json({ message: "Not found" });
    res.json(video);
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
      categoryId: req.body.categoryId || null,
      createdAt: new Date(),
    };
    const result = await db.collection("videos").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const db = getDB();
    const updates = {
      title: req.body.title,
      youtubeUrl: req.body.youtubeUrl,
      description: req.body.description || "",
      categoryId: req.body.categoryId || null,
      updatedAt: new Date(),
    };
    await db
      .collection("videos")
      .updateOne({ _id: new ObjectId(req.params.id) }, { $set: updates });
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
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

module.exports = { getAll, getGrouped, getOne, create, update, remove };
