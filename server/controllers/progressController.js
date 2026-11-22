import Progress from "../models/Progress.js";

export async function getMyProgress(req, res, next) {
    try {
        res.json(
            await Progress.find({ userId: req.user._id }).populate("entityId"),
        );
    } catch (err) {
        next(err);
    }
}

export async function upsertProgress(req, res, next) {
    try {
        const { entityId, status, notes } = req.body;
        const entry = await Progress.findOneAndUpdate(
            { userId: req.user._id, entityId },
            { status, notes },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true,
            },
        );
        res.json(entry);
    } catch (err) {
        next(err);
    }
}

export async function deleteProgress(req, res, next) {
    try {
        await Progress.findOneAndDelete({
            userId: req.user._id,
            entityId: req.params.entityId,
        });
        res.json({ message: "Progress cleared" });
    } catch (err) {
        next(err);
    }
}

export async function getStats(req, res, next) {
    try {
        const totals = await Progress.aggregate([
            { $match: { userId: req.user._id } },
            { $group: { _id: "$status", count: { $sum: 1 } } },
        ]);
        const byMonth = await Progress.aggregate([
            { $match: { userId: req.user._id, status: "completed" } },
            {
                $group: {
                    _id: {
                        year: { $year: "$updatedAt" },
                        month: { $month: "$updatedAt" },
                    },
                    count: { $sum: 1 },
                },
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } },
        ]);
        res.json({ totals, byMonth });
    } catch (err) {
        next(err);
    }
}
