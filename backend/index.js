import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";            
import connectDB from "./config/db.js";
import itemRouter from "./routes/item.route.js";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,             
  })
);

app.use(express.json());
app.use(cookieParser());

connectDB();

app.use("/api/item", itemRouter);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`App is Listening on PORT ${port}`);
});

app.get("/", (req, res) => {
  res.send("API IS WORKING");
});
