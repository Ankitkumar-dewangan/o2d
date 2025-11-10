import { Routes, Route } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import StatCard from "../components/StatCard"
import DataTable from "../components/DataTable"
import OrdersPage from "./OrdersPage"
import InvoicesPage from "./InvoicesPage"

const SAMPLE_ORDERS = [
  { id: "ORD001", date: "2025-05-10", status: "delivered", total: "$250.00", items: 3 },
  { id: "ORD002", date: "2025-05-08", status: "in-transit", total: "$125.50", items: 2 },
  { id: "ORD003", date: "2025-05-05", status: "delivered", total: "$450.00", items: 5 },
]

export default function UserDashboard({ user, onLogout }) {
  const columns = [
    { key: "id", label: "Order ID" },
    { key: "date", label: "Date" },
    { key: "items", label: "Items" },
    { key: "total", label: "Total" },
    { key: "status", label: "Status" },
  ]

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar isAdmin={false} onLogout={onLogout} />
      <main
        style={{
          flex: 1,
          overflow: "auto",
          backgroundColor: "var(--bg-primary)",
        }}
      >
        <Routes>
          <Route
            path="/"
            element={
              <div style={{ padding: "2rem" }}>
                <div style={{ marginBottom: "2rem" }}>
                  <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Welcome, {user.name}</h1>
                  <p style={{ color: "var(--text-secondary)" }}>Your order summary</p>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "1.5rem",
                    marginBottom: "2rem",
                  }}
                >
                  <StatCard icon="📦" label="Total Orders" value="12" />
                  <StatCard icon="🚚" label="In Transit" value="2" />
                  <StatCard icon="✅" label="Delivered" value="10" />
                </div>

                <div
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: `1px solid var(--border)`,
                    borderRadius: "0.5rem",
                    padding: "1.5rem",
                  }}
                >
                  <h2 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>Recent Orders</h2>
                  <DataTable columns={columns} data={SAMPLE_ORDERS} />
                </div>
              </div>
            }
          />
          <Route path="/orders" element={<OrdersPage isAdmin={false} />} />
          <Route path="/invoices" element={<InvoicesPage isAdmin={false} />} />
        </Routes>
      </main>
    </div>
  )
}
