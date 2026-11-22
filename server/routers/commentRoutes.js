import { Router } from "express";
import { body, param } from "express-validator";
import {
    listComments,
    createComment,
    deleteComment,
} from "../controllers/commentController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.get("/", listComments);
router.post(
    "/",
    protect,
    [
        body("entityId").isMongoId(),
        body("text").trim().isLength({ min: 1, max: 1000 }),
        body("rating").optional().isInt({ min: 1, max: 5 }),
    ],
    validate,
    createComment,
);
router.delete(
    "/:id",
    protect,
    [param("id").isMongoId()],
    validate,
    deleteComment,
);

export default router;
