import express from "express";
const authRoutes = express.Router();
import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  deleteAccount,
    check
} from "../controllers/auth.controller.js";
authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.post("/logout", authMiddleware, logout);
authRoutes.get("/check", authMiddleware, check);
authRoutes.get("/profile", authMiddleware, getProfile);
authRoutes.put("/update-profile", authMiddleware, updateProfile);
authRoutes.delete("/delete-account", authMiddleware, deleteAccount);
export default authRoutes;

