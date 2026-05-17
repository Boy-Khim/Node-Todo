import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import userRouter from "./route/userRoute.ts";
import todoRouter from "./route/todoRoute.ts";
dotenv.config();

const app = express();
app.use(cors());

app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/products", todoRouter);

// 👇 ADD THIS — catches multer/cloudinary errors
app.use((err: any, req: any, res: any, next: any) => {
  console.error("🔴 ERROR:", err.message);
  res.status(500).json({ message: err.message });
});

export default app;
