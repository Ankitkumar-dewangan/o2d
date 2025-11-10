export default function StatCard({ icon, label, value, trend }) {
  return (
    <div
      style={{
        backgroundColor: "var(--bg-secondary)",
        border: `1px solid var(--border)`,
        borderRadius: "0.5rem",
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          marginBottom: "0.5rem",
        }}
      >
        <span style={{ fontSize: "1.5rem" }}>{icon}</span>
        <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>{label}</span>
      </div>
      <div
        style={{
          fontSize: "2rem",
          fontWeight: "700",
          color: "var(--text-primary)",
        }}
      >
        {value}
      </div>
      {trend && (
        <div
          style={{
            fontSize: "0.875rem",
            color: trend > 0 ? "var(--success)" : "var(--danger)",
            marginTop: "0.25rem",
          }}
        >
          {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}% from last month
        </div>
      )}
    </div>
  )
}
