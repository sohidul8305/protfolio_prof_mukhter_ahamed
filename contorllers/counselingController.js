const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// GET all bookings (admin)
const getAll = async (req, res) => {
  try {
    const db = getDB();
    const bookings = await db
      .collection("counseling_bookings")
      .find()
      .sort({ createdAt: -1 })
      .toArray();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST — new booking (public)
const create = async (req, res) => {
  try {
    const db = getDB();
    const {
      fullName,
      mobile,
      email,
      address,
      preferredDate,
      preferredTime,
      sessionMode,
      topics,
      message,
      package: pkg,
    } = req.body;

    if (!fullName || !mobile || !email || !preferredDate) {
      return res.status(400).json({ message: "সকল আবশ্যিক তথ্য পূরণ করুন।" });
    }

    const doc = {
      fullName,
      mobile,
      email,
      address: address || "",
      preferredDate: new Date(preferredDate),
      preferredTime: preferredTime || "",
      sessionMode: sessionMode || "অনলাইন (Zoom/Google Meet)",
      topics: topics || [],
      message: message || "",
      package: pkg || {}, // { id, name, duration, price, priceNum }
      status: "pending", // pending | confirmed | completed | cancelled
      createdAt: new Date(),
    };

    const result = await db.collection("counseling_bookings").insertOne(doc);
    res.status(201).json({ ...doc, _id: result.insertedId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH — update status (admin)
const updateStatus = async (req, res) => {
  try {
    const db = getDB();
    const { status } = req.body;
    const valid = ["pending", "confirmed", "completed", "cancelled"];
    if (!valid.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    await db
      .collection("counseling_bookings")
      .updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: { status, updatedAt: new Date() } },
      );
    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE (admin)
const remove = async (req, res) => {
  try {
    const db = getDB();
    const result = await db
      .collection("counseling_bookings")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0)
      return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, updateStatus, remove };
