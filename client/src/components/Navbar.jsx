import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate("/login");
    }

    return (
        <nav className="navbar">
            <Link to="/" className="brand">
                Dark Souls Navigator
            </Link>
            <div className="nav-links">
                {user && (
                    <>
                        <NavLink to="/dashboard">Dashboard</NavLink>
                        <NavLink to="/pathfinder">Path Finder</NavLink>
                        <NavLink to="/whereami">Placement Finder</NavLink>
                        <NavLink to="/ldguesser">Lordran Guesser</NavLink>
                        <NavLink to="/profile">Profile</NavLink>
                    </>
                )}
            </div>
            <div className="nav-actions">
                <button
                    type="button"
                    className="ghost-btn"
                    onClick={toggleTheme}
                >
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>
                {user ? (
                    <>
                        <span className="user-chip">{user.username}</span>
                        <button
                            type="button"
                            className="ghost-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="ghost-btn">
                            Login
                        </Link>
                        <Link to="/register" className="ghost-btn">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
