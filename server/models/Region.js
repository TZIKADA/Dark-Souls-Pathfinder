import mongoose from "mongoose";

const regionSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true, trim: true },
        description: { type: String, default: "" },
        colors: { type: [String], default: [] },
        temperature: {
            type: String,
            enum: ["cold", "average", "hot"],
            default: "average",
        },
        enemies: { type: [String], default: [] },
        imageUrl: { type: String, default: "" },
    },
    { timestamps: true },
);

export default mongoose.model("Region", regionSchema);
