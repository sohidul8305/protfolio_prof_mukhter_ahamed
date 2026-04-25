const { getDB } = require("../config/db");

const COLLECTION = "newsletter_subscribers";

// POST /api/newsletter
const subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Valid email is required." });
    }

    const db = getDB();
    const col = db.collection(COLLECTION);

    // Prevent duplicate subscriptions
    const existing = await col.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res
        .status(409)
        .json({ success: false, message: "Email already subscribed." });
    }

    await col.insertOne({
      email: email.toLowerCase().trim(),
      subscribedAt: new Date(),
      active: true,
    });

    return res
      .status(201)
      .json({ success: true, message: "Subscribed successfully." });
  } catch (err) {
    console.error("[Newsletter] subscribe error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// GET /api/newsletter  (admin — list all subscribers)
const listSubscribers = async (req, res) => {
  try {
    const db = getDB();
    const subscribers = await db
      .collection(COLLECTION)
      .find(
        { active: true },
        { projection: { _id: 0, email: 1, subscribedAt: 1 } },
      )
      .sort({ subscribedAt: -1 })
      .toArray();

    return res.status(200).json({ success: true, data: subscribers });
  } catch (err) {
    console.error("[Newsletter] listSubscribers error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// DELETE /api/newsletter/:email  (unsubscribe)
const unsubscribe = async (req, res) => {
  try {
    const email = req.params.email?.toLowerCase().trim();
    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email param required." });
    }

    const db = getDB();
    const result = await db
      .collection(COLLECTION)
      .updateOne(
        { email },
        { $set: { active: false, unsubscribedAt: new Date() } },
      );

    if (result.matchedCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Subscriber not found." });
    }

    return res
      .status(200)
      .json({ success: true, message: "Unsubscribed successfully." });
  } catch (err) {
    console.error("[Newsletter] unsubscribe error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

module.exports = { subscribe, listSubscribers, unsubscribe };
