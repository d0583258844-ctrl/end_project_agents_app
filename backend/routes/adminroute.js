import express from "express";
import { createAgent, getAllAgents } from "../controllers/admincontroller.js";
import { protect, protectAdmin } from "../middleware/protectmiddle.js";

const router = express.Router()

router.post("/users", protectAdmin, createAgent)

router.get("/users", protectAdmin, getAllAgents)

export default router