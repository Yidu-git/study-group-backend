import express from "express";
import { fetchLeaderBoard } from "../controllers/LeaderboardController.js";

const router = express.Router();

router.get("/", fetchLeaderBoard);

export default router;
