import { useEffect, useMemo, useState } from "react";
import api from "../api/axios.js";
import EntityCard from "../components/EntityCard.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useProgress } from "../context/ProgressContext.jsx";

const TYPES = [
    { key: "all", label: "All" },
    { key: "boss", label: "Bosses" },
    { key: "shortcut", label: "Shortcuts" },
    { key: "key_item", label: "Key Items" },
];

export default function PathFinder() {
    const { statusOf } = useProgress();
    const [entities, setEntities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [type, setType] = useState("boss");
    const [query, setQuery] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            setError("");
            try {
                const params = type === "all" ? {} : { type };
                const { data } = await api.get("/entities", { params });
                if (!cancelled) setEntities(data);
            } catch (err) {
                if (!cancelled)
                    setError(
                        err.response?.data?.message ||
                            "Failed to load entities",
                    );
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [type]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return entities;
        return entities.filter(
            (e) =>
                e.name.toLowerCase().includes(q) ||
                (e.description || "").toLowerCase().includes(q),
        );
    }, [entities, query]);

    return (
        <section>
            <h1>Path Finder</h1>
            <div className="toolbar">
                <div className="tabs">
                    {TYPES.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            className={`tab-btn ${type === t.key ? "active" : ""}`}
                            onClick={() => setType(t.key)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
                <input
                    type="search"
                    placeholder="Search…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>
            {loading && <Loading />}
            {error && <ErrorState message={error} />}
            {!loading && !error && filtered.length === 0 && (
                <EmptyState message="No entities match." />
            )}
            {!loading && !error && filtered.length > 0 && (
                <div className="grid grid-2">
                    {filtered.map((e) => (
                        <EntityCard
                            key={e._id}
                            entity={e}
                            status={statusOf(e._id)}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
