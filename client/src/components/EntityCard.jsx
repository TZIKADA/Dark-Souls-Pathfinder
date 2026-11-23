import { Link } from "react-router-dom";

export default function EntityCard({ entity, status }) {
    return (
        <Link to={`/entity/${entity._id}`} className="entity-card">
            <div className="entity-card-media">
                {entity.imageUrl ? (
                    <img
                        src={entity.imageUrl}
                        alt={entity.name}
                        loading="lazy"
                    />
                ) : (
                    <div className="entity-card-placeholder">
                        {entity.name?.[0]?.toUpperCase() || "?"}
                    </div>
                )}
                <span
                    className={`status-badge status-${status}`}
                    title={status}
                />
            </div>
            <div className="entity-card-body">
                <h3>{entity.name}</h3>
                <p className="muted">
                    {entity.type} · {entity.regionId?.name || "Unknown region"}
                </p>
                {entity.description && (
                    <p className="entity-card-desc">{entity.description}</p>
                )}
            </div>
        </Link>
    );
}
