const { MongoClient } = require("mongodb");

let db;

const connectDB = async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db(process.env.DB_NAME || "islamic-scholar");
    console.log("MongoDB Atlas connected (raw driver)");
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  }
};

const getDB = () => {
  if (!db) throw new Error("DB not initialized. Call connectDB first.");
  return db;
};

module.exports = { connectDB, getDB };
