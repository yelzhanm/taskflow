/** PRESENTER: one number tile. */
export function StatCard({ label, value, accent }) {
  return (
    <div className="stat-card" style={{ borderTopColor: accent }}>
      <span className="muted small">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
