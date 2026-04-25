const { getDB } = require("../config/db");

const COLLECTION = "contact_messages";

// POST /api/contact
const sendMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email." });
    }

    const db = getDB();
    const result = await db.collection(COLLECTION).insertOne({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone?.trim() || null,
      subject: subject?.trim() || null,
      message: message.trim(),
      status: "unread", // unread | read | replied
      createdAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Message sent successfully.",
      id: result.insertedId,
    });
  } catch (err) {
    console.error("[Contact] sendMessage error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// GET /api/contact  — admin: list all messages
const listMessages = async (req, res) => {
  try {
    const db = getDB();
    const messages = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return res.status(200).json({ success: true, data: messages });
  } catch (err) {
    console.error("[Contact] listMessages error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// PATCH /api/contact/:id/status  — mark read | replied
const updateStatus = async (req, res) => {
  try {
    const { ObjectId } = require("mongodb");
    const { id } = req.params;
    const { status } = req.body;

    if (!["unread", "read", "replied"].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status." });
    }

    const db = getDB();
    const result = await db
      .collection(COLLECTION)
      .updateOne(
        { _id: new ObjectId(id) },
        { $set: { status, updatedAt: new Date() } },
      );

    if (result.matchedCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found." });
    }

    return res.status(200).json({ success: true, message: "Status updated." });
  } catch (err) {
    console.error("[Contact] updateStatus error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// DELETE /api/contact/:id
const deleteMessage = async (req, res) => {
  try {
    const { ObjectId } = require("mongodb");
    const db = getDB();
    const result = await db
      .collection(COLLECTION)
      .deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found." });
    }

    return res.status(200).json({ success: true, message: "Message deleted." });
  } catch (err) {
    console.error("[Contact] deleteMessage error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

module.exports = { sendMessage, listMessages, updateStatus, deleteMessage };
