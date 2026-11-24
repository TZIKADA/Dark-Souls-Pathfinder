import { useState } from "react";
import api from "../api/axios.js";

export default function LordranGuesser() {
    const [target, setTarget] = useState(null);
    const [guess, setGuess] = useState("");
    const [guesses, setGuesses] = useState([]);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [status, setStatus] = useState("ready"); // ready | loading | playing | done
    const [error, setError] = useState("");

    async function start(resetRun = false) {
        setStatus("loading");
        setError("");
        setGuesses([]);
        if (resetRun) {
            setScore(0);
            setStreak(0);
        }
        try {
            const { data } = await api.get("/sessions/random", {
                params: { type: "boss" },
            });
            setTarget(data);
            setStatus("playing");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load");
            setStatus("ready");
        }
    }

    function submitGuess(e) {
        e.preventDefault();
        const text = guess.trim();
        if (!text || !target) return;

        const correct = text.toLowerCase() === target.name.toLowerCase();
        const nextGuesses = [{ guess: text, correct }, ...guesses];
        setGuesses(nextGuesses);
        setGuess("");

        if (correct) {
            // Increment streak on solve (or use `nextGuesses.length === 1` for first-guess streaks)
            const nextStreak = streak + 1;
            const streakBonus = (nextStreak - 1) * 10;
            const roundPoints =
                Math.max(115 - nextGuesses.length * 15, 10) + streakBonus;
            const newScore = score + roundPoints;

            setStreak(nextStreak);
            setBestStreak((b) => Math.max(b, nextStreak));
            setScore(newScore);
            setStatus("done");

            api.post("/sessions", {
                mode: "boss",
                score: newScore,
                streak: nextStreak,
                guesses: nextGuesses.map((g) => ({
                    guess: g.guess,
                    correct: g.correct,
                })),
            }).catch(() => {});
        } else {
            // Optional: reset streak on a wrong guess (remove this block if streak only resets on Give Up / New Run)
            setStreak(0);
        }
    }

    function giveUp() {
        setStreak(0);
        setStatus("done");
    }

    if (status === "loading")
        return <p className="state state-loading">Loading…</p>;

    return (
        <section>
            <h1>Lordran Guesser</h1>
            <p className="muted">
                Guess the boss from its region. Fewer guesses = more points.
            </p>

            {/* Score & Streak HUD */}
            {status !== "ready" && (
                <div className="grid grid-3" style={{ marginBottom: "16px" }}>
                    <div className="card">
                        <h3>Score</h3>
                        <p className="stat">{score}</p>
                    </div>
                    <div className="card">
                        <h3>Streak</h3>
                        <p className="stat">{streak} 🔥</p>
                    </div>
                    <div className="card">
                        <h3>Best Streak</h3>
                        <p className="stat">{bestStreak}</p>
                    </div>
                </div>
            )}

            {error && <div className="alert alert-error">{error}</div>}

            {status === "ready" && (
                <button className="btn" onClick={() => start(true)}>
                    Start game
                </button>
            )}

            {status === "playing" && target && (
                <>
                    <div className="card">
                        <h3>Hint</h3>
                        <p>
                            Region: <strong>{target.regionId?.name}</strong>
                        </p>
                        {target.description && <p>{target.description}</p>}
                    </div>
                    <form className="form" onSubmit={submitGuess}>
                        <input
                            value={guess}
                            onChange={(e) => setGuess(e.target.value)}
                            placeholder="Boss name…"
                            autoFocus
                        />
                        <div className="row">
                            <button className="btn">Guess</button>
                            <button
                                type="button"
                                className="ghost-btn"
                                onClick={giveUp}
                            >
                                Give up
                            </button>
                        </div>
                    </form>
                    <ul className="list">
                        {guesses.map((g, i) => (
                            <li
                                key={i}
                                className={g.correct ? "correct" : "wrong"}
                            >
                                {g.guess} {g.correct ? "✓" : "✗"}
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {status === "done" && (
                <>
                    <div className="card">
                        <h3>
                            {guesses[0]?.correct
                                ? `Solved: ${target.name}`
                                : `Answer: ${target.name}`}
                        </h3>
                        <p>
                            Score: <span className="stat">{score}</span> ·
                            Streak: <span className="stat">{streak}</span>
                        </p>
                    </div>
                    <div className="cta-row">
                        <button className="btn" onClick={() => start(false)}>
                            Next boss
                        </button>
                        <button
                            className="ghost-btn"
                            onClick={() => start(true)}
                        >
                            New run (reset)
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}
