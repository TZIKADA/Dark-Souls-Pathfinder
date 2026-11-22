import Comment from "../models/Comment.js";

export async function listComments(req, res, next) {
    try {
        const filter = req.query.entityId
            ? { entityId: req.query.entityId }
            : {};
        res.json(
            await Comment.find(filter)
                .populate("userId", "username")
                .sort({ createdAt: -1 }),
        );
    } catch (err) {
        next(err);
    }
}

export async function createComment(req, res, next) {
    try {
        const { entityId, text, rating } = req.body;
        const comment = await Comment.create({
            userId: req.user._id,
            entityId,
            text,
            rating,
        });
        res.status(201).json(await comment.populate("userId", "username"));
    } catch (err) {
        next(err);
    }
}

export async function deleteComment(req, res, next) {
    try {
        const comment = await Comment.findById(req.params.id);
        if (!comment)
            return res.status(404).json({ message: "Comment not found" });
        const isOwner = comment.userId.toString() === req.user._id.toString();
        if (!isOwner && req.user.role !== "admin") {
            return res.status(403).json({ message: "Not allowed" });
        }
        await comment.deleteOne();
        res.json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
}
