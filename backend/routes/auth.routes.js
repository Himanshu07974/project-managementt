import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { authMiddleWare } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.post("/signup", register);
router.post("/login", login);

router.get("/me", authMiddleWare, (req, res) => {
  res.send({
    message: "User Authorized",
    user: req.user,
  });
});

export default router;
