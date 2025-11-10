import DataTable from "../components/DataTable"

const SAMPLE_ORDERS = [
  { id: "ORD001", customer: "John Doe", date: "2025-05-10", status: "delivered", total: "$250.00", items: 3 },
  { id: "ORD002", customer: "Jane Smith", date: "2025-05-09", status: "in-transit", total: "$125.50", items: 2 },
  { id: "ORD003", customer: "Mike Johnson", date: "2025-05-08", status: "pending", total: "$450.00", items: 5 },
  { id: "ORD004", customer: "Sarah Williams", date: "2025-05-07", status: "delivered", total: "$320.75", items: 4 },
  { id: "ORD005", customer: "Tom Brown", date: "2025-05-06", status: "cancelled", total: "$180.00", items: 2 },
]

export default function OrdersPage({ isAdmin }) {
  const columns = [
    { key: "id", label: "Order ID" },
    ...(isAdmin ? [{ key: "customer", label: "Customer" }] : []),
    { key: "date", label: "Date" },
    { key: "items", label: "Items" },
    { key: "total", label: "Total" },
    { key: "status", label: "Status" },
  ]

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>
          {isAdmin ? "All Orders" : "My Orders"}
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>Manage and track all orders</p>
      </div>

      <div
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: `1px solid var(--border)`,
          borderRadius: "0.5rem",
          padding: "1.5rem",
        }}
      >
        <DataTable columns={columns} data={SAMPLE_ORDERS} />
      </div>
    </div>
  )
}
