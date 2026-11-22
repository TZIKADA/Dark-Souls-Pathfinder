import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios.js";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function EntityEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [regions, setRegions] = useState([]);
    const [form, setForm] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            setError("");
            try {
                const [er, rr] = await Promise.all([
                    api.get(`/entities/${id}`),
                    api.get("/regions"),
                ]);
                if (!cancelled) {
                    const e = er.data;
                    setForm({
                        name: e.name,
                        type: e.type,
                        regionId: e.regionId?._id || e.regionId,
                        description: e.description || "",
                    });
                    setRegions(rr.data);
                }
            } catch (err) {
                if (!cancelled)
                    setError(err.response?.data?.message || "Failed to load");
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [id]);

    const update = (f, v) => setForm((p) => ({ ...p, [f]: v }));

    async function onSubmit(e) {
        e.preventDefault();
        setFormError("");
        if (!form.name.trim()) return setFormError("Name required");
        setSaving(true);
        try {
            await api.put(`/entities/${id}`, form);
            navigate(`/entity/${id}`);
        } catch (err) {
            setFormError(err.response?.data?.message || "Failed");
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete() {
        if (!window.confirm("Delete this entity?")) return;
        try {
            await api.delete(`/entities/${id}`);
            navigate("/pathfinder");
        } catch (err) {
            setFormError(err.response?.data?.message || "Failed");
        }
    }

    if (loading) return <Loading />;
    if (error) return <ErrorState message={error} />;
    if (!form) return null;
    if (user.role !== "admin") return <ErrorState message="Admin only" />;

    return (
        <section>
            <h1>Edit: {form.name}</h1>
            <form className="form" onSubmit={onSubmit}>
                {formError && (
                    <div className="alert alert-error">{formError}</div>
                )}
                <label>
                    Name
                    <input
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                    />
                </label>
                <label>
                    Type
                    <select
                        value={form.type}
                        onChange={(e) => update("type", e.target.value)}
                    >
                        <option value="boss">Boss</option>
                        <option value="shortcut">Shortcut</option>
                        <option value="key_item">Key Item</option>
                    </select>
                </label>
                <label>
                    Region
                    <select
                        value={form.regionId}
                        onChange={(e) => update("regionId", e.target.value)}
                    >
                        {regions.map((r) => (
                            <option key={r._id} value={r._id}>
                                {r.name}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Description
                    <textarea
                        rows={4}
                        value={form.description}
                        onChange={(e) => update("description", e.target.value)}
                    />
                </label>
                <div className="row">
                    <button className="btn" disabled={saving}>
                        {saving ? "Saving…" : "Save"}
                    </button>
                    <button
                        type="button"
                        className="btn danger"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                </div>
            </form>
        </section>
    );
}
