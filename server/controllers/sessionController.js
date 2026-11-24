import GameSession from "../models/GameSession.js";
import Entity from "../models/Entity.js";
export async function createSession(req, res, next) {
    try {
        const { mode, score, streak = 0, guesses } = req.body;
        res.status(201).json(
            await GameSession.create({
                userId: req.user._id,
                mode,
                score,
                streak,
                guesses,
            }),
        );
    } catch (err) {
        next(err);
    }
}
export async function mySessions(req, res, next) {
    try {
        res.json(
            await GameSession.find({ userId: req.user._id }).sort({
                createdAt: -1,
            }),
        );
    } catch (err) {
        next(err);
    }
}
export async function leaderboard(req, res, next) {
    try {
        res.json(
            await GameSession.aggregate([
                {
                    $group: {
                        _id: "$userId",
                        bestScore: { $max: "$score" },
                        bestStreak: { $max: "$streak" },
                        games: { $sum: 1 },
                    },
                },
                { $sort: { bestScore: -1 } },
                { $limit: 10 },
                {
                    $lookup: {
                        from: "users",
                        localField: "_id",
                        foreignField: "_id",
                        as: "user",
                    },
                },
                { $unwind: "$user" },
                {
                    $project: {
                        _id: 0,
                        userId: "$_id",
                        username: "$user.username",
                        bestScore: 1,
                        bestStreak: 1,
                        games: 1,
                    },
                },
            ]),
        );
    } catch (err) {
        next(err);
    }
}
export async function randomEntity(req, res, next) {
    try {
        const { type = "boss" } = req.query;
        const count = await Entity.countDocuments({ type });
        if (!count)
            return res.status(404).json({ message: "No entities found" });
        const e = await Entity.findOne({ type })
            .skip(Math.floor(Math.random() * count))
            .populate("regionId", "name");
        res.json(e);
    } catch (err) {
        next(err);
    }
}
