import express from "express";
import { authMiddleWare } from "../middlewares/auth.middleware.js";
import {
  createProductController,
  fetchProductController,
  updatedProductController,
} from "../controllers/product.controller.js";
const router = express.Router();

router.post("/product", authMiddleWare, createProductController);
router.get("/products", authMiddleWare, fetchProductController);
router.put("/products/:id", authMiddleWare, updatedProductController);
export default router;
