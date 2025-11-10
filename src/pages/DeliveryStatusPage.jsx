import DataTable from "../components/DataTable"

const SAMPLE_DELIVERIES = [
  {
    id: "DEL001",
    orderId: "ORD001",
    driver: "Ahmed Hassan",
    status: "delivered",
    location: "Downtown",
    eta: "Completed",
  },
  {
    id: "DEL002",
    orderId: "ORD002",
    driver: "Fatima Khan",
    status: "in-transit",
    location: "Near Customer",
    eta: "2:30 PM",
  },
  { id: "DEL003", orderId: "ORD003", driver: "Ali Raza", status: "pending", location: "Warehouse", eta: "4:00 PM" },
  {
    id: "DEL004",
    orderId: "ORD004",
    driver: "Zainab Ahmed",
    status: "delivered",
    location: "Downtown",
    eta: "Completed",
  },
]

export default function DeliveryStatusPage() {
  const columns = [
    { key: "id", label: "Delivery ID" },
    { key: "orderId", label: "Order ID" },
    { key: "driver", label: "Driver" },
    { key: "location", label: "Current Location" },
    { key: "status", label: "Status" },
    { key: "eta", label: "ETA" },
  ]

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Delivery Status</h1>
        <p style={{ color: "var(--text-secondary)" }}>Real-time tracking of all deliveries</p>
      </div>

      <div
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: `1px solid var(--border)`,
          borderRadius: "0.5rem",
          padding: "1.5rem",
        }}
      >
        <DataTable columns={columns} data={SAMPLE_DELIVERIES} />
      </div>
    </div>
  )
}
