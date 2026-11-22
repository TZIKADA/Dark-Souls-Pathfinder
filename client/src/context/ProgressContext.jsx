import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import api from "../api/axios.js";
import { useAuth } from "./AuthContext.jsx";

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
    const { user } = useAuth();
    const [progress, setProgress] = useState([]);
    const [loading, setLoading] = useState(false);

    const refresh = useCallback(async () => {
        if (!user) {
            setProgress([]);
            return;
        }
        setLoading(true);
        try {
            const { data } = await api.get("/progress");
            setProgress(data);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    async function setStatus(entityId, status, notes = "") {
        const { data } = await api.post("/progress", {
            entityId,
            status,
            notes,
        });
        setProgress((prev) => {
            const idx = prev.findIndex(
                (p) => (p.entityId?._id || p.entityId) === entityId,
            );
            if (idx === -1) return [...prev, data];
            const next = [...prev];
            next[idx] = data;
            return next;
        });
    }

    function statusOf(entityId) {
        return (
            progress.find((p) => (p.entityId?._id || p.entityId) === entityId)
                ?.status || "locked"
        );
    }

    return (
        <ProgressContext.Provider
            value={{ progress, loading, refresh, setStatus, statusOf }}
        >
            {children}
        </ProgressContext.Provider>
    );
}

export const useProgress = () => {
    const ctx = useContext(ProgressContext);
    if (!ctx) throw new Error("useProgress must be inside ProgressProvider");
    return ctx;
};
