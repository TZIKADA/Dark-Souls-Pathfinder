import { Router } from "express";
import { body, param } from "express-validator";
import {
    listRegions,
    getRegion,
    createRegion,
    updateRegion,
    deleteRegion,
    findMatchingRegions,
} from "../controllers/regionController.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.get("/", listRegions);
router.post("/match", findMatchingRegions);
router.get("/:id", [param("id").isMongoId()], validate, getRegion);

router.post(
    "/",
    protect,
    adminOnly,
    [
        body("name").trim().isLength({ min: 2 }),
        body("temperature").optional().isIn(["cold", "average", "hot"]),
        body("colors").optional().isArray(),
        body("enemies").optional().isArray(),
    ],
    validate,
    createRegion,
);

router.put(
    "/:id",
    protect,
    adminOnly,
    [param("id").isMongoId()],
    validate,
    updateRegion,
);
router.delete(
    "/:id",
    protect,
    adminOnly,
    [param("id").isMongoId()],
    validate,
    deleteRegion,
);

export default router;
