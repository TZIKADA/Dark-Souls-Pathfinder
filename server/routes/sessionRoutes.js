import { Router } from "express";
import { body } from "express-validator";
import {
    createSession,
    mySessions,
    leaderboard,
    randomEntity,
} from "../controllers/sessionController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
const router = Router();
router.get("/random", randomEntity);
router.get("/leaderboard", leaderboard);
router.get("/mine", protect, mySessions);
router.post(
    "/",
    protect,
    [
        body("mode").isIn(["boss", "item"]),
        body("score").isInt({ min: 0 }),
        body("streak").optional().isInt({ min: 0 }),
    ],
    validate,
    createSession,
);
export default router;
