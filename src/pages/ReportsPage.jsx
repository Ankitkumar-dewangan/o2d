import Chart from "../components/Chart"

const MONTHLY_DATA = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1900 },
  { label: "Mar", value: 1500 },
  { label: "Apr", value: 2200 },
  { label: "May", value: 2900 },
  { label: "Jun", value: 2500 },
]

const STATUS_DATA = [
  { label: "Pending", value: 45 },
  { label: "In Transit", value: 120 },
  { label: "Delivered", value: 1050 },
  { label: "Cancelled", value: 33 },
]

export default function ReportsPage() {
  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Reports & Analytics</h1>
        <p style={{ color: "var(--text-secondary)" }}>Performance metrics and insights</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
          gap: "1.5rem",
        }}
      >
        <div
          style={{
            backgroundColor: "var(--bg-secondary)",
            border: `1px solid var(--border)`,
            borderRadius: "0.5rem",
            padding: "1.5rem",
          }}
        >
          <h2 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>Monthly Orders</h2>
          <Chart data={MONTHLY_DATA} type="bar" />
        </div>

        <div
          style={{
            backgroundColor: "var(--bg-secondary)",
            border: `1px solid var(--border)`,
            borderRadius: "0.5rem",
            padding: "1.5rem",
          }}
        >
          <h2 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>Order Status Breakdown</h2>
          <Chart data={STATUS_DATA} type="pie" />
        </div>
      </div>
    </div>
  )
}
