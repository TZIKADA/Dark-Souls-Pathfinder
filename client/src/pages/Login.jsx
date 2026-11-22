import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const { state } = useLocation();
    const from = state?.from?.pathname || "/dashboard";

    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function validate() {
        const next = {};
        if (!identifier.trim()) next.identifier = "Username or email required";
        if (!password) next.password = "Password required";
        setErrors(next);
        return Object.keys(next).length === 0;
    }

    async function onSubmit(e) {
        e.preventDefault();
        setServerError("");
        if (!validate()) return;
        setSubmitting(true);
        try {
            await login(identifier.trim(), password);
            navigate(from, { replace: true });
        } catch (err) {
            setServerError(err.response?.data?.message || "Login failed");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="auth-page">
            <h1>Login</h1>
            <form onSubmit={onSubmit} className="form" noValidate>
                {serverError && (
                    <div className="alert alert-error">{serverError}</div>
                )}
                <label>
                    Username or Email
                    <input
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        autoComplete="username"
                    />
                    {errors.identifier && (
                        <span className="field-error">{errors.identifier}</span>
                    )}
                </label>
                <label>
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                    />
                    {errors.password && (
                        <span className="field-error">{errors.password}</span>
                    )}
                </label>
                <button className="btn" disabled={submitting}>
                    {submitting ? "Logging in…" : "Log in"}
                </button>
                <p className="muted">
                    No account? <Link to="/register">Register</Link>
                </p>
            </form>
        </div>
    );
}
