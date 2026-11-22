export default function Loading({ message = "Loading…" }) {
    return <div className="state state-loading">{message}</div>;
}
