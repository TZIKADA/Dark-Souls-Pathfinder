import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useProgress } from "../context/ProgressContext.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Dashboard() {
    const { user } = useAuth();
    const { progress } = useProgress();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            setError("");
            try {
                const { data } = await api.get("/progress/stats");
                if (!cancelled) setStats(data);
            } catch (err) {
                if (!cancelled)
                    setError(
                        err.response?.data?.message || "Failed to load stats",
                    );
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [progress.length]);

    const completed =
        stats?.totals.find((t) => t._id === "completed")?.count || 0;
    const inProgress =
        stats?.totals.find((t) => t._id === "in_progress")?.count || 0;

    return (
        <section>
            <h1>Welcome, {user.username}</h1>
            {loading && <Loading />}
            {error && <ErrorState message={error} />}
            {!loading && !error && (
                <>
                    <div className="grid grid-3">
                        <div className="card">
                            <h3>Completed</h3>
                            <p className="stat">{completed}</p>
                        </div>
                        <div className="card">
                            <h3>In Progress</h3>
                            <p className="stat">{inProgress}</p>
                        </div>
                        <div className="card">
                            <h3>Tracked</h3>
                            <p className="stat">{progress.length}</p>
                        </div>
                    </div>
                    <h2>Monthly completion</h2>
                    {!stats?.byMonth || stats.byMonth.length === 0 ? (
                        <EmptyState message="No completed entities yet." />
                    ) : (
                        <ul className="list">
                            {stats.byMonth.map((r) => (
                                <li key={`${r._id.year}-${r._id.month}`}>
                                    {r._id.year}-
                                    {String(r._id.month).padStart(2, "0")}:{" "}
                                    {r.count}
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="cta-row">
                        <Link className="btn" to="/pathfinder">
                            Open Path Finder
                        </Link>
                        <Link className="btn" to="/ldguesser">
                            Play Lordran Guesser
                        </Link>
                    </div>
                </>
            )}
        </section>
    );
}
