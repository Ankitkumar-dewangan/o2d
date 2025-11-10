"use client"

export default function SimpleChart({ data, type = "bar" }) {
  const maxValue = Math.max(...data.map((d) => d.value))
  const total = data.reduce((sum, d) => sum + d.value, 0)

  if (type === "pie") {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "2rem",
          padding: "2rem",
        }}
      >
        <div
          style={{
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: `conic-gradient(
            ${data
              .map((d, i) => {
                const percentage = (d.value / total) * 100
                const colors = ["var(--primary)", "var(--success)", "var(--warning)", "var(--danger)"]
                const color = colors[i % colors.length]
                return `${color} ${(d.value / total) * 360}deg`
              })
              .join(", ")}
          )`,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {data.map((d, i) => {
            const colors = ["var(--primary)", "var(--success)", "var(--warning)", "var(--danger)"]
            const color = colors[i % colors.length]
            const percentage = ((d.value / total) * 100).toFixed(1)
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "0.875rem",
                }}
              >
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "2px",
                    backgroundColor: color,
                  }}
                />
                <span>
                  {d.label}: {percentage}%
                </span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-around",
        height: "250px",
        gap: "1rem",
        padding: "1rem",
        borderRadius: "0.5rem",
      }}
    >
      {data.map((d, i) => {
        const height = (d.value / maxValue) * 100
        return (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.5rem",
              flex: 1,
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${height}%`,
                backgroundColor: "var(--primary)",
                borderRadius: "0.375rem 0.375rem 0 0",
                minHeight: "10px",
                transition: "background-color 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "var(--primary-dark)")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "var(--primary)")}
            />
            <span
              style={{
                fontSize: "0.75rem",
                color: "var(--text-secondary)",
                textAlign: "center",
                minWidth: "50px",
              }}
            >
              {d.label}
            </span>
            <span
              style={{
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "var(--text-primary)",
              }}
            >
              {d.value}
            </span>
          </div>
        )
      })}
    </div>
  )
}
