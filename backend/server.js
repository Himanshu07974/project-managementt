import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
const app = express();

import { connect_db } from "./config/db.js";
import router from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
app.use(cors());
app.use(express.json());
app.use("/api/auth", router);
app.use("/api", productRoutes);
// ✅ CORS ENABLE (MOST IMPORTANT)

app.listen(process.env.PORT, () => {
  console.log(`Server Running on ${process.env.PORT}`);
});

connect_db();
