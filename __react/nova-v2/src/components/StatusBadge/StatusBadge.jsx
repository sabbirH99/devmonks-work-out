import "./StatusBadge.css";

function StatusBadge({ status = "Pending" }) {
    const modifier = status.toLowerCase();

    return (
        <span className={`status_badge status_badge--${modifier}`}>
            {status}
        </span>
    );
}

export default StatusBadge;
