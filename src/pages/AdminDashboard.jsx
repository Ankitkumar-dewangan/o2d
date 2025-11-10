"use client"

import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import StatCard from "../components/StatCard"
import Chart from "../components/Chart"
import OrdersPage from "./OrdersPage"
import DeliveryStatusPage from "./DeliveryStatusPage"
import InvoicesPage from "./InvoicesPage"
import ReportsPage from "./ReportsPage"
import AppointmentsPage from "./AppointmentsPage"

export default function AdminDashboard({ user, onLogout }) {
  const [dashboardData] = useState({
    totalOrders: 1248,
    activeDeliveries: 87,
    completedDeliveries: 1156,
    revenue: "$98,543",
  })

  const orderChartData = [
    { label: "Pending", value: 45 },
    { label: "In Transit", value: 87 },
    { label: "Delivered", value: 1156 },
    { label: "Cancelled", value: 12 },
  ]

  const revenueChartData = [
    { label: "Jan", value: 8500 },
    { label: "Feb", value: 7200 },
    { label: "Mar", value: 9100 },
    { label: "Apr", value: 6800 },
    { label: "May", value: 10200 },
    { label: "Jun", value: 9800 },
  ]

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar isAdmin={true} onLogout={onLogout} />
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
                  <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                    Welcome back, {user.name}
                  </h1>
                  <p style={{ color: "var(--text-secondary)" }}>Here's your dashboard overview</p>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "1.5rem",
                    marginBottom: "2rem",
                  }}
                >
                  <StatCard icon="📦" label="Total Orders" value={dashboardData.totalOrders} trend={12} />
                  <StatCard icon="🚚" label="Active Deliveries" value={dashboardData.activeDeliveries} trend={8} />
                  <StatCard icon="✅" label="Completed" value={dashboardData.completedDeliveries} trend={15} />
                  <StatCard icon="💰" label="Revenue" value={dashboardData.revenue} trend={22} />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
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
                    <h2 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>
                      Order Status Distribution
                    </h2>
                    <Chart data={orderChartData} type="pie" />
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      border: `1px solid var(--border)`,
                      borderRadius: "0.5rem",
                      padding: "1.5rem",
                    }}
                  >
                    <h2 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>Monthly Revenue</h2>
                    <Chart data={revenueChartData} type="bar" />
                  </div>
                </div>
              </div>
            }
          />
          <Route path="/orders" element={<OrdersPage isAdmin={true} />} />
          <Route path="/delivery" element={<DeliveryStatusPage isAdmin={true} />} />
          <Route path="/invoices" element={<InvoicesPage isAdmin={true} />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
        </Routes>
      </main>
    </div>
  )
}
