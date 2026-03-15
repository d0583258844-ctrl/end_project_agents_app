import express from "express";
// import { createReport, getReports } from "../controllers/reportscontroller.js";
import { createReport } from "../controllers/reportscontroller.js";
import { protect } from "../middleware/protectmiddle.js";

const router = express.Router()


// router.get("/", protect, createReport)

router.get("/reports",protect, createReport)

export default router