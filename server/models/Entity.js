import mongoose from "mongoose";

const entitySchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        type: {
            type: String,
            enum: ["boss", "shortcut", "key_item"],
            required: true,
        },
        regionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Region",
            required: true,
        },
        description: { type: String, default: "" },
        imageUrl: { type: String, default: "" },
        requiredFor: [{ type: mongoose.Schema.Types.ObjectId, ref: "Entity" }],
    },
    { timestamps: true },
);

entitySchema.index({ name: 1, type: 1 }, { unique: true });
entitySchema.index({ regionId: 1 });

export default mongoose.model("Entity", entitySchema);
