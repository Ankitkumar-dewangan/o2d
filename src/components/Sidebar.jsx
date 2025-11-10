"use client"

import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"

export default function Sidebar({ isAdmin, onLogout }) {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const adminLinks = [
    { path: "/admin", label: "Dashboard", icon: "📊" },
    { path: "/admin/orders", label: "Orders", icon: "📦" },
    { path: "/admin/delivery", label: "Delivery Status", icon: "🚚" },
    { path: "/admin/invoices", label: "Invoices", icon: "📄" },
    { path: "/admin/reports", label: "Reports", icon: "📈" },
    { path: "/admin/appointments", label: "Appointments", icon: "📅" },
  ]

  const userLinks = [
    { path: "/user", label: "Dashboard", icon: "📊" },
    { path: "/user/orders", label: "My Orders", icon: "📦" },
    { path: "/user/invoices", label: "Invoices", icon: "📄" },
  ]

  const links = isAdmin ? adminLinks : userLinks

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + "/")
  }

  const handleLogout = () => {
    onLogout()
    navigate("/login")
  }

  return (
    <aside
      style={{
        width: collapsed ? "80px" : "var(--sidebar-width)",
        backgroundColor: "var(--bg-secondary)",
        borderRight: `1px solid var(--border)`,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.3s ease",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "1.5rem",
          borderBottom: `1px solid var(--border)`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {!collapsed && <h1 style={{ fontSize: "1.25rem", fontWeight: "700" }}>ODM</h1>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            padding: "0.5rem",
            borderRadius: "0.375rem",
            backgroundColor: "var(--bg-tertiary)",
            color: "var(--text-primary)",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "var(--border)")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "var(--bg-tertiary)")}
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Navigation Links */}
      <nav
        style={{
          flex: 1,
          padding: "1rem 0",
          overflow: "auto",
        }}
      >
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.875rem 1.5rem",
              color: isActive(link.path) ? "var(--primary)" : "var(--text-secondary)",
              backgroundColor: isActive(link.path) ? "rgba(59, 130, 246, 0.1)" : "transparent",
              borderLeft: isActive(link.path) ? `4px solid var(--primary)` : "4px solid transparent",
              transition: "all 0.2s",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              if (!isActive(link.path)) {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)"
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive(link.path)) {
                e.currentTarget.style.backgroundColor = "transparent"
              }
            }}
          >
            <span>{link.icon}</span>
            {!collapsed && <span>{link.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div
        style={{
          padding: "1rem",
          borderTop: `1px solid var(--border)`,
        }}
      >
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "0.75rem",
            backgroundColor: "var(--danger)",
            color: "white",
            borderRadius: "0.375rem",
            fontWeight: "500",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#dc2626")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "var(--danger)")}
        >
          {collapsed ? "🚪" : "Logout"}
        </button>
      </div>
    </aside>
  )
}
