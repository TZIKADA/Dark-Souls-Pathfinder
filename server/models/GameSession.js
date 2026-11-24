import mongoose from "mongoose";
const guessSchema = new mongoose.Schema(
    { guess: String, correct: Boolean },
    { _id: false },
);
const gameSessionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        mode: { type: String, enum: ["boss", "item"], required: true },
        score: { type: Number, default: 0, min: 0 },
        streak: { type: Number, default: 0, min: 0 },
        guesses: { type: [guessSchema], default: [] },
    },
    { timestamps: true },
);
export default mongoose.model("GameSession", gameSessionSchema);
