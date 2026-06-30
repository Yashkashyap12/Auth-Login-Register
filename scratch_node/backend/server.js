import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import authRoutes from "./routes/authRoutes.js";
import "./config/db.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

app.listen(process.env.PORT || 8000, () => {
  console.log(`Server started at http://localhost:${process.env.PORT || 8000}`);
});
