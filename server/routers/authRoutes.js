import { Router } from "express";
import { body } from "express-validator";
import { register, login, logout, me } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.post(
    "/register",
    [
        body("username")
            .trim()
            .isLength({ min: 3, max: 32 })
            .withMessage("Username 3-32 chars"),
        body("email").trim().isEmail().withMessage("Valid email required"),
        body("password").isLength({ min: 6 }).withMessage("Password ≥ 6 chars"),
    ],
    validate,
    register,
);

router.post(
    "/login",
    [
        body("identifier").notEmpty().withMessage("Username or email required"),
        body("password").notEmpty().withMessage("Password required"),
    ],
    validate,
    login,
);

router.post("/logout", logout);
router.get("/me", protect, me);

export default router;
