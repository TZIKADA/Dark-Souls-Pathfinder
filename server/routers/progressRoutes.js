import { Router } from "express";
import { body } from "express-validator";
import {
    getMyProgress,
    upsertProgress,
    deleteProgress,
    getStats,
} from "../controllers/progressController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();
router.use(protect);

router.get("/", getMyProgress);
router.get("/stats", getStats);
router.post(
    "/",
    [
        body("entityId").isMongoId(),
        body("status").isIn(["locked", "in_progress", "completed"]),
        body("notes").optional().isString(),
    ],
    validate,
    upsertProgress,
);
router.delete("/:entityId", deleteProgress);

export default router;
