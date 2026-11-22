export default function EmptyState({ message = "Nothing here yet." }) {
    return <div className="state state-empty">{message}</div>;
}
