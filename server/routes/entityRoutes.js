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
const rules = [
    body("name").trim().isLength({ min: 2 }),
    body("type").isIn(["boss", "shortcut", "key_item"]),
    body("regionId").isMongoId(),
];
router.get("/", listEntities);
router.get("/:id", [param("id").isMongoId()], validate, getEntity);
router.post("/", protect, adminOnly, rules, validate, createEntity);
router.put(
    "/:id",
    protect,
    adminOnly,
    [param("id").isMongoId(), ...rules],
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
