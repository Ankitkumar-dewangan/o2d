import DataTable from "../components/DataTable"

const SAMPLE_APPOINTMENTS = [
  {
    id: "APT001",
    customer: "John Doe",
    date: "2025-05-15",
    time: "10:00 AM",
    status: "scheduled",
    reason: "Delivery Appointment",
  },
  {
    id: "APT002",
    customer: "Jane Smith",
    date: "2025-05-16",
    time: "2:00 PM",
    status: "completed",
    reason: "Product Demonstration",
  },
  {
    id: "APT003",
    customer: "Mike Johnson",
    date: "2025-05-17",
    time: "11:30 AM",
    status: "pending",
    reason: "Service Visit",
  },
  {
    id: "APT004",
    customer: "Sarah Williams",
    date: "2025-05-18",
    time: "3:00 PM",
    status: "scheduled",
    reason: "Training Session",
  },
]

export default function AppointmentsPage() {
  const columns = [
    { key: "id", label: "Appointment ID" },
    { key: "customer", label: "Customer" },
    { key: "date", label: "Date" },
    { key: "time", label: "Time" },
    { key: "reason", label: "Reason" },
    { key: "status", label: "Status" },
  ]

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Appointments</h1>
        <p style={{ color: "var(--text-secondary)" }}>Manage customer appointments</p>
      </div>

      <div
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: `1px solid var(--border)`,
          borderRadius: "0.5rem",
          padding: "1.5rem",
        }}
      >
        <DataTable columns={columns} data={SAMPLE_APPOINTMENTS} />
      </div>
    </div>
  )
}
