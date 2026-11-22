import { Link } from "react-router-dom";

export default function EntityCard({ entity, status }) {
    return (
        <Link to={`/entity/${entity._id}`} className="entity-card">
            <div className={`status-dot status-${status}`} />
            <div>
                <h3>{entity.name}</h3>
                <p className="muted">
                    {entity.type} · {entity.regionId?.name || "Unknown region"}
                </p>
                {entity.description && <p>{entity.description}</p>}
            </div>
        </Link>
    );
}
