import { useState } from "react";
import api from "../api/axios.js";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";

const ENEMIES = [
    "undead",
    "knights",
    "slimes",
    "lizards",
    "snakes",
    "plants",
    "demons",
    "bugs",
    "dragons",
];
const TEMPS = [
    { value: "cold", label: "Cold" },
    { value: "average", label: "Average" },
    { value: "hot", label: "Hot" },
];

export default function WhereAmI() {
    const [colors, setColors] = useState(["#c9a227", "#4a4a4a", "#2a2a2a"]);
    const [temperature, setTemperature] = useState("average");
    const [enemies, setEnemies] = useState([]);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const toggleEnemy = (n) =>
        setEnemies((p) =>
            p.includes(n) ? p.filter((e) => e !== n) : [...p, n],
        );

    async function onSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const { data } = await api.post("/regions/match", {
                colors,
                temperature,
                enemies,
            });
            setResults(data);
        } catch (err) {
            setError(err.response?.data?.message || "Search failed");
        } finally {
            setLoading(false);
        }
    }

    function reset() {
        setColors(["#c9a227", "#4a4a4a", "#2a2a2a"]);
        setTemperature("average");
        setEnemies([]);
        setResults(null);
        setError("");
    }

    return (
        <section>
            <h1>Placement Finder</h1>
            <p className="muted">
                Describe your surroundings and we'll guess the region.
            </p>

            <form className="form" onSubmit={onSubmit}>
                <fieldset>
                    <legend>Colors</legend>
                    <div className="row">
                        {colors.map((c, i) => (
                            <input
                                key={i}
                                type="color"
                                value={c}
                                onChange={(e) => {
                                    const next = [...colors];
                                    next[i] = e.target.value;
                                    setColors(next);
                                }}
                            />
                        ))}
                    </div>
                    <div className="row">
                        <button
                            type="button"
                            className="ghost-btn"
                            onClick={() => setColors([...colors, "#000000"])}
                        >
                            + Add color
                        </button>
                        {colors.length > 1 && (
                            <button
                                type="button"
                                className="ghost-btn"
                                onClick={() => setColors(colors.slice(0, -1))}
                            >
                                – Remove
                            </button>
                        )}
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Temperature</legend>
                    <div className="row">
                        {TEMPS.map((t) => (
                            <label key={t.value} className="radio">
                                <input
                                    type="radio"
                                    name="temperature"
                                    value={t.value}
                                    checked={temperature === t.value}
                                    onChange={() => setTemperature(t.value)}
                                />
                                {t.label}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Enemies</legend>
                    <div className="chip-row">
                        {ENEMIES.map((e) => (
                            <button
                                key={e}
                                type="button"
                                className={`chip ${enemies.includes(e) ? "active" : ""}`}
                                onClick={() => toggleEnemy(e)}
                            >
                                {e}
                            </button>
                        ))}
                    </div>
                </fieldset>

                <div className="row">
                    <button className="btn" disabled={loading}>
                        {loading ? "Searching…" : "Find me"}
                    </button>
                    <button type="button" className="ghost-btn" onClick={reset}>
                        Reset
                    </button>
                </div>
            </form>

            {loading && <Loading />}
            {error && <ErrorState message={error} />}
            {results && !loading && !error && results.length === 0 && (
                <EmptyState message="No region matches." />
            )}
            {results && results.length > 0 && (
                <div className="grid grid-2">
                    {results.map((r) => (
                        <div key={r._id} className="card">
                            <h3>{r.name}</h3>
                            <p>{r.description}</p>
                            <p className="muted">
                                Temperature: {r.temperature}
                            </p>
                            <div className="row">
                                {r.colors.map((c) => (
                                    <span
                                        key={c}
                                        className="color-swatch"
                                        style={{ background: c }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
