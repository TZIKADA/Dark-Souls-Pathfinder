import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios.js";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useProgress } from "../context/ProgressContext.jsx";

const STATUSES = ["locked", "in_progress", "completed"];

export default function EntityDetail() {
    const { id } = useParams();
    const { user } = useAuth();
    const { statusOf, setStatus } = useProgress();

    const [entity, setEntity] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({ text: "", rating: 5 });
    const [formError, setFormError] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            setError("");
            try {
                const [er, cr] = await Promise.all([
                    api.get(`/entities/${id}`),
                    api.get("/comments", { params: { entityId: id } }),
                ]);
                if (!cancelled) {
                    setEntity(er.data);
                    setComments(cr.data);
                }
            } catch (err) {
                if (!cancelled)
                    setError(
                        err.response?.data?.message || "Failed to load entity",
                    );
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [id]);

    async function handleStatus(newStatus) {
        setSaving(true);
        setFormError("");
        try {
            await setStatus(entity._id, newStatus);
        } catch (err) {
            setFormError(err.response?.data?.message || "Failed to save");
        } finally {
            setSaving(false);
        }
    }

    async function addComment(e) {
        e.preventDefault();
        setFormError("");
        if (!form.text.trim()) return setFormError("Comment cannot be empty");
        try {
            const { data } = await api.post("/comments", {
                entityId: entity._id,
                text: form.text.trim(),
                rating: Number(form.rating),
            });
            setComments((p) => [data, ...p]);
            setForm({ text: "", rating: 5 });
        } catch (err) {
            setFormError(err.response?.data?.message || "Failed");
        }
    }

    async function deleteComment(cid) {
        try {
            await api.delete(`/comments/${cid}`);
            setComments((p) => p.filter((c) => c._id !== cid));
        } catch (err) {
            setFormError(err.response?.data?.message || "Failed");
        }
    }

    if (loading) return <Loading />;
    if (error) return <ErrorState message={error} />;
    if (!entity) return <EmptyState message="Entity not found." />;

    const currentStatus = statusOf(entity._id);

    return (
        <section>
            <Link to="/pathfinder">← Back</Link>
            <h1>{entity.name}</h1>
            <p className="muted">
                {entity.type} · {entity.regionId?.name || "Unknown"}
            </p>
            {entity.description && <p>{entity.description}</p>}

            <div className="card">
                <h3>Progress</h3>
                <div className="row">
                    {STATUSES.map((s) => (
                        <button
                            key={s}
                            type="button"
                            className={`btn ${currentStatus === s ? "" : "ghost-btn"}`}
                            disabled={saving}
                            onClick={() => handleStatus(s)}
                        >
                            {s.replace("_", " ")}
                        </button>
                    ))}
                </div>
                {user.role === "admin" && (
                    <p>
                        <Link to={`/entity/${entity._id}/edit`}>
                            Edit this entity
                        </Link>
                    </p>
                )}
                {formError && (
                    <div className="alert alert-error">{formError}</div>
                )}
            </div>

            <div className="card">
                <h3>Reviews</h3>
                {comments.length === 0 && (
                    <EmptyState message="No reviews yet." />
                )}
                <ul className="comments">
                    {comments.map((c) => (
                        <li key={c._id}>
                            <div className="row-between">
                                <strong>
                                    {c.userId?.username || "Unknown"}
                                </strong>
                                <span className="muted">★ {c.rating}</span>
                            </div>
                            <p>{c.text}</p>
                            {(c.userId?._id === user.id ||
                                user.role === "admin") && (
                                <button
                                    type="button"
                                    className="ghost-btn"
                                    onClick={() => deleteComment(c._id)}
                                >
                                    Delete
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
                <form className="form" onSubmit={addComment}>
                    <label>
                        Your review
                        <textarea
                            rows={3}
                            value={form.text}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, text: e.target.value }))
                            }
                        />
                    </label>
                    <label>
                        Rating
                        <select
                            value={form.rating}
                            onChange={(e) =>
                                setForm((f) => ({
                                    ...f,
                                    rating: e.target.value,
                                }))
                            }
                        >
                            {[5, 4, 3, 2, 1].map((n) => (
                                <option key={n} value={n}>
                                    {n} ★
                                </option>
                            ))}
                        </select>
                    </label>
                    <button className="btn">Add review</button>
                </form>
            </div>
        </section>
    );
}
