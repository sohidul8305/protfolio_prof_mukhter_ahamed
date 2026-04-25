require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

// All routes prefixed with /api — no conflicts
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/videos", require("./routes/videoRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/gallery", require("./routes/galleryRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));
app.use("/api/meet", require("./routes/meetRoutes"));
app.use("/api/counseling", require("./routes/counselingRoutes"));
app.use("/api/newsletter", require("./routes/newsletterRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));

// 404 handler for unknown api routes
app.use("/api/*", (req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

const start = async () => {
  await connectDB();
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
};

start();
