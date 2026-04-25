const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// GET all applications (admin only)
const getAll = async (req, res) => {
  try {
    const db = getDB();
    const applications = await db
      .collection("meet_applications")
      .find()
      .sort({ createdAt: -1 })
      .toArray();
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST — submit new application
const create = async (req, res) => {
  try {
    const db = getDB();
    const { fullName, mobile, email, address, reasons, meetType, message } =
      req.body;

    if (!fullName || !mobile || !email || !address) {
      return res.status(400).json({ message: "সকল আবশ্যিক তথ্য পূরণ করুন।" });
    }

    const doc = {
      fullName,
      mobile,
      email,
      address,
      reasons: reasons || [],
      meetType: meetType || "ফাউন্ডেশন অফিসে সরাসরি",
      message: message || "",
      status: "pending", // pending | approved | rejected
      createdAt: new Date(),
    };

    const result = await db.collection("meet_applications").insertOne(doc);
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
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    await db
      .collection("meet_applications")
      .updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: { status, updatedAt: new Date() } },
      );
    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE — remove application (admin)
const remove = async (req, res) => {
  try {
    const db = getDB();
    const result = await db
      .collection("meet_applications")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0)
      return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, create, updateStatus, remove };
