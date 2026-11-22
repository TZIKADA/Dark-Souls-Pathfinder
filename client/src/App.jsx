import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PathFinder from "./pages/PathFinder.jsx";
import EntityDetail from "./pages/EntityDetail.jsx";
import EntityEdit from "./pages/EntityEdit.jsx";
import WhereAmI from "./pages/WhereAmI.jsx";
import LordranGuesser from "./pages/LordranGuesser.jsx";
import Profile from "./pages/Profile.jsx";

export default function App() {
    return (
        <div className="app-shell">
            <Navbar />
            <main className="main">
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/dashboard" replace />}
                    />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/pathfinder"
                        element={
                            <ProtectedRoute>
                                <PathFinder />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/entity/:id"
                        element={
                            <ProtectedRoute>
                                <EntityDetail />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/entity/:id/edit"
                        element={
                            <ProtectedRoute>
                                <EntityEdit />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/whereami"
                        element={
                            <ProtectedRoute>
                                <WhereAmI />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/ldguesser"
                        element={
                            <ProtectedRoute>
                                <LordranGuesser />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="*"
                        element={<Navigate to="/dashboard" replace />}
                    />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}
