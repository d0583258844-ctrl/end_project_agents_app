import express from "express";
import { getCurrenAgent, login } from "../controllers/authcontroller.js"
import { protect } from "../middleware/protectmiddle.js";

const router = express.Router()

router.post("/login", login )

router.get("/me",protect, getCurrenAgent)

export default router