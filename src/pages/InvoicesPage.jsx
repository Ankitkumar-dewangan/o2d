import DataTable from "../components/DataTable"

const SAMPLE_INVOICES = [
  { id: "INV001", orderId: "ORD001", date: "2025-05-10", amount: "$250.00", status: "paid" },
  { id: "INV002", orderId: "ORD002", date: "2025-05-09", amount: "$125.50", status: "pending" },
  { id: "INV003", orderId: "ORD003", date: "2025-05-08", amount: "$450.00", status: "overdue" },
  { id: "INV004", orderId: "ORD004", date: "2025-05-07", amount: "$320.75", status: "paid" },
  { id: "INV005", orderId: "ORD005", date: "2025-05-06", amount: "$180.00", status: "cancelled" },
]

export default function InvoicesPage({ isAdmin }) {
  const columns = [
    { key: "id", label: "Invoice ID" },
    { key: "orderId", label: "Order ID" },
    { key: "date", label: "Date" },
    { key: "amount", label: "Amount" },
    { key: "status", label: "Status" },
  ]

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Invoices</h1>
        <p style={{ color: "var(--text-secondary)" }}>Manage invoices and payments</p>
      </div>

      <div
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: `1px solid var(--border)`,
          borderRadius: "0.5rem",
          padding: "1.5rem",
        }}
      >
        <DataTable columns={columns} data={SAMPLE_INVOICES} />
      </div>
    </div>
  )
}
