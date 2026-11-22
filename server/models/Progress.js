import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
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
        status: {
            type: String,
            enum: ["locked", "in_progress", "completed"],
            default: "locked",
        },
        notes: { type: String, default: "" },
    },
    { timestamps: true },
);

progressSchema.index({ userId: 1, entityId: 1 }, { unique: true });

export default mongoose.model("Progress", progressSchema);
