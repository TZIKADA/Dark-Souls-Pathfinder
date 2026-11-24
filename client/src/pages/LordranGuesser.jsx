import { useState } from "react";
import api from "../api/axios.js";

export default function LordranGuesser() {
    const [target, setTarget] = useState(null);
    const [guess, setGuess] = useState("");
    const [guesses, setGuesses] = useState([]);
    const [score, setScore] = useState(0);
    const [status, setStatus] = useState("ready"); // ready | loading | playing | done
    const [error, setError] = useState("");

    async function start() {
        setStatus("loading");
        setError("");
        setGuesses([]);
        setScore(0);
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
            const newScore =
                score + Math.max(115 - nextGuesses.length * 15, 10);
            setScore(newScore);
            setStatus("done");
            api.post("/sessions", {
                mode: "boss",
                score: newScore,
                guesses: nextGuesses.map((g) => ({
                    guess: g.guess,
                    correct: g.correct,
                })),
            }).catch(() => {});
        }
    }

    if (status === "loading")
        return <p className="state state-loading">Loading…</p>;

    return (
        <section>
            <h1>Lordran Guesser</h1>
            <p className="muted">
                Guess the boss from its region. Fewer guesses = more points.
            </p>
            {error && <div className="alert alert-error">{error}</div>}

            {status === "ready" && (
                <button className="btn" onClick={start}>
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
                        <button className="btn">Guess</button>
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
                        <h3>Solved: {target.name}</h3>
                        <p>
                            Score: <span className="stat">{score}</span>
                        </p>
                    </div>
                    <button className="btn" onClick={start}>
                        Play again
                    </button>
                </>
            )}
        </section>
    );
}
