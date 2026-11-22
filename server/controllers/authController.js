import jwt from "jsonwebtoken";
import User from "../models/User.js";

const signToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

function setCookie(res, token) {
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
}

export async function register(req, res, next) {
    try {
        const { username, email, password } = req.body;
        const exists = await User.findOne({ $or: [{ email }, { username }] });
        if (exists)
            return res
                .status(409)
                .json({ message: "Username or email already in use" });

        const user = await User.create({ username, email, password });
        setCookie(res, signToken(user._id));
        res.status(201).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        next(err);
    }
}

export async function login(req, res, next) {
    try {
        const { identifier, password } = req.body;
        const user = await User.findOne({
            $or: [
                { email: identifier.toLowerCase() },
                { username: identifier },
            ],
        }).select("+password");

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        setCookie(res, signToken(user._id));
        res.json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        next(err);
    }
}

export function logout(req, res) {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
}

export async function me(req, res) {
    res.json({
        user: {
            id: req.user._id,
            username: req.user.username,
            email: req.user.email,
            role: req.user.role,
        },
    });
}
