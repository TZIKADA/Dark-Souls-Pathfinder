import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const update = (f, v) => setForm((p) => ({ ...p, [f]: v }));

    function validate() {
        const next = {};
        if (form.username.trim().length < 3)
            next.username = "At least 3 characters";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            next.email = "Valid email required";
        if (form.password.length < 6) next.password = "At least 6 characters";
        setErrors(next);
        return Object.keys(next).length === 0;
    }

    async function onSubmit(e) {
        e.preventDefault();
        setServerError("");
        if (!validate()) return;
        setSubmitting(true);
        try {
            await register(
                form.username.trim(),
                form.email.trim(),
                form.password,
            );
            navigate("/dashboard", { replace: true });
        } catch (err) {
            setServerError(
                err.response?.data?.message || "Registration failed",
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="auth-page">
            <h1>Create account</h1>
            <form onSubmit={onSubmit} className="form" noValidate>
                {serverError && (
                    <div className="alert alert-error">{serverError}</div>
                )}
                <label>
                    Username
                    <input
                        value={form.username}
                        onChange={(e) => update("username", e.target.value)}
                    />
                    {errors.username && (
                        <span className="field-error">{errors.username}</span>
                    )}
                </label>
                <label>
                    Email
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                    />
                    {errors.email && (
                        <span className="field-error">{errors.email}</span>
                    )}
                </label>
                <label>
                    Password
                    <input
                        type="password"
                        value={form.password}
                        onChange={(e) => update("password", e.target.value)}
                    />
                    {errors.password && (
                        <span className="field-error">{errors.password}</span>
                    )}
                </label>
                <button className="btn" disabled={submitting}>
                    {submitting ? "Creating…" : "Register"}
                </button>
                <p className="muted">
                    Have an account? <Link to="/login">Log in</Link>
                </p>
            </form>
        </div>
    );
}
