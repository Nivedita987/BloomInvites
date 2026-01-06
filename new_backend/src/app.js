// const express = require("express");
// const cors = require("cors");
// const authRoutes = require("./routes/authRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);

// app.get("/", (req, res) => {
//   res.send("BloomInvites Backend Running 🚀");
// });

// module.exports = app;

import express from "express";
import cors from "cors";

const app = express();   // 👈 THIS LINE WAS MISSING or BELOW

// middlewares
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// routes
import authRoutes from "./routes/authRoutes.js";
app.use("/api/auth", authRoutes);

export default app;
