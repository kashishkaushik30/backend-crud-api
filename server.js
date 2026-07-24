import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import backendRoutes from "./routes/backend.routes.js";
import { errorHandler   } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", backendRoutes);

//Error Handling Middleware
app.use(errorHandler);

dotenv.config();

connectDB();

const PORT = process.env.PORT || 6001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});