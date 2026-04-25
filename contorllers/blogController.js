const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");
const cloudinary = require("../config/cloudinary");

const getAll = async (req, res) => {
  try {
    const db = getDB();
    const blogs = await db
      .collection("blogs")
      .find()
      .sort({ createdAt: -1 })
      .toArray();
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getOne = async (req, res) => {
  try {
    const db = getDB();
    const blog = await db
      .collection("blogs")
      .findOne({ _id: new ObjectId(req.params.id) });
    if (!blog) return res.status(404).json({ message: "Not found" });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const db = getDB();
    const doc = {
      title: req.body.title,
      content: req.body.content,
      imageUrl: req.body.imageUrl,
      publicId: req.body.publicId || "",
      author: req.body.author || "Admin",
      createdAt: new Date(),
    };
    const result = await db.collection("blogs").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const db = getDB();
    const blog = await db
      .collection("blogs")
      .findOne({ _id: new ObjectId(req.params.id) });
    if (!blog) return res.status(404).json({ message: "Not found" });
    if (blog.publicId) await cloudinary.uploader.destroy(blog.publicId);
    await db
      .collection("blogs")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, getOne, create, remove };
