import { Router } from "express";
import { body, param } from "express-validator";
import {
    listEntities,
    getEntity,
    createEntity,
    updateEntity,
    deleteEntity,
} from "../controllers/entityController.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();
const entityRules = [
    body("name").trim().isLength({ min: 2 }).withMessage("Name required"),
    body("type")
        .isIn(["boss", "shortcut", "key_item"])
        .withMessage("Invalid type"),
    body("regionId").isMongoId().withMessage("Valid regionId required"),
    body("description").optional().isString(),
    body("requiredFor").optional().isArray(),
];

router.get("/", listEntities);
router.get("/:id", [param("id").isMongoId()], validate, getEntity);
router.post("/", protect, adminOnly, entityRules, validate, createEntity);
router.put(
    "/:id",
    protect,
    adminOnly,
    [param("id").isMongoId(), ...entityRules],
    validate,
    updateEntity,
);
router.delete(
    "/:id",
    protect,
    adminOnly,
    [param("id").isMongoId()],
    validate,
    deleteEntity,
);

export default router;
