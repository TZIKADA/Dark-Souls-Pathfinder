import { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Profile() {
    const { user } = useAuth();
    const [sessions, setSessions] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            setError("");
            try {
                const [m, b] = await Promise.all([
                    api.get("/sessions/mine"),
                    api.get("/sessions/leaderboard"),
                ]);
                if (!cancelled) {
                    setSessions(m.data);
                    setLeaderboard(b.data);
                }
            } catch (err) {
                if (!cancelled)
                    setError(err.response?.data?.message || "Failed");
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section>
            <h1>Profile</h1>
            <div className="card">
                <p>
                    <strong>Username:</strong> {user.username}
                </p>
                <p>
                    <strong>Email:</strong> {user.email}
                </p>
                <p>
                    <strong>Role:</strong> {user.role}
                </p>
            </div>
            {loading && <Loading />}
            {error && <ErrorState message={error} />}
            {!loading && !error && (
                <>
                    <h2>Game history</h2>
                    {sessions.length === 0 ? (
                        <EmptyState message="No games played yet." />
                    ) : (
                        <ul className="list">
                            {sessions.map((s) => (
                                <li key={s._id}>
                                    {s.mode} — {s.score} pts (streak:{" "}
                                    {s.streak || 0}) —{" "}
                                    {new Date(s.createdAt).toLocaleString()}
                                </li>
                            ))}
                        </ul>
                    )}
                    <h2>Leaderboard</h2>
                    {leaderboard.length === 0 ? (
                        <EmptyState message="No scores yet." />
                    ) : (
                        <ol className="list">
                            {leaderboard.map((r) => (
                                <li key={r.userId}>
                                    {r.username}: {r.bestScore} pts · best
                                    streak: {r.bestStreak || 0} ({r.games}{" "}
                                    games)
                                </li>
                            ))}
                        </ol>
                    )}
                </>
            )}
        </section>
    );
}
