"use client"

import { useState } from "react"

export default function DataTable({ columns, data, onRowClick }) {
  const [sortBy, setSortBy] = useState(null)
  const [sortOrder, setSortOrder] = useState("asc")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredData = data.filter((row) =>
    columns.some((col) => String(row[col.key]).toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const sortedData = sortBy
    ? [...filteredData].sort((a, b) => {
        const aVal = a[sortBy]
        const bVal = b[sortBy]
        return sortOrder === "asc" ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal))
      })
    : filteredData

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(key)
      setSortOrder("asc")
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "0.75rem",
          backgroundColor: "var(--bg-secondary)",
          border: `1px solid var(--border)`,
          borderRadius: "0.375rem",
          color: "var(--text-primary)",
          fontSize: "0.875rem",
        }}
      />
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.875rem",
          }}
        >
          <thead>
            <tr style={{ borderBottom: `1px solid var(--border)` }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  style={{
                    padding: "1rem",
                    textAlign: "left",
                    color: "var(--text-secondary)",
                    fontWeight: "500",
                    cursor: "pointer",
                    backgroundColor: "var(--bg-tertiary)",
                    userSelect: "none",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(59, 130, 246, 0.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-tertiary)")}
                >
                  {col.label} {sortBy === col.key ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, idx) => (
              <tr
                key={idx}
                onClick={() => onRowClick?.(row)}
                style={{
                  borderBottom: `1px solid var(--border)`,
                  cursor: onRowClick ? "pointer" : "default",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (onRowClick) e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent"
                }}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    style={{
                      padding: "1rem",
                      color: col.key === "status" ? getStatusColor(row[col.key]) : "var(--text-primary)",
                    }}
                  >
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        Showing {sortedData.length} of {data.length} records
      </div>
    </div>
  )
}

function getStatusColor(status) {
  const colors = {
    pending: "var(--warning)",
    completed: "var(--success)",
    cancelled: "var(--danger)",
    "in-transit": "var(--primary)",
    delivered: "var(--success)",
  }
  return colors[status] || "var(--text-primary)"
}
