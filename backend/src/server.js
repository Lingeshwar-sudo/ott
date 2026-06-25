import express from "express";
import cors from "cors";

import "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "StreamVista Backend Running Successfully",
  });
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Movie Routes
app.use("/api/movies", movieRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});