import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        entityId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Entity",
            required: true,
        },
        text: { type: String, required: true, trim: true, maxlength: 1000 },
        rating: { type: Number, min: 1, max: 5, default: 5 },
    },
    { timestamps: true },
);

commentSchema.index({ entityId: 1, createdAt: -1 });

export default mongoose.model("Comment", commentSchema);
