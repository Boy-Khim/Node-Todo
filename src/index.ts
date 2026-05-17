import dotenv from "dotenv";
import connectDB from "./config/db.ts";
import app from "./app.ts";
dotenv.config({
  path: "./.env",
});

const startServer = async () => {
  try {
    console.log("MONGODB_URI:", process.env.MONGODB_URI);
    await connectDB();

    const server = app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at port : ${process.env.PORT}`);
    });

    server.on("error", (err) => {
      console.error("Server error:", err);
    });
  } catch (err) {
    console.log("MONGO db connection failed !!! ", err);
  }
};
startServer();
