"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const DUMMY_USERS = [
  { id: 1, username: "admin", password: "admin123", role: "admin", name: "Admin User" },
  { id: 2, username: "user", password: "user123", role: "user", name: "John Doe" },
]

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    const user = DUMMY_USERS.find((u) => u.username === username && u.password === password)

    if (user) {
      onLogin({
        id: user.id,
        username: user.username,
        role: user.role,
        name: user.name,
      })
      navigate(user.role === "admin" ? "/admin" : "/user")
    } else {
      setError("Invalid credentials")
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: `1px solid var(--border)`,
          borderRadius: "0.5rem",
          padding: "3rem 2rem",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5)",
        }}
      >
        <h1
          style={{
            fontSize: "1.875rem",
            fontWeight: "700",
            marginBottom: "0.5rem",
            textAlign: "center",
          }}
        >
          Order Delivery Management
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "var(--text-secondary)",
            marginBottom: "2rem",
            fontSize: "0.875rem",
          }}
        >
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label
              style={{
                display: "block",
                color: "var(--text-secondary)",
                fontSize: "0.875rem",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin or user"
              style={{
                width: "100%",
                padding: "0.75rem",
                backgroundColor: "var(--bg-tertiary)",
                border: `1px solid var(--border)`,
                borderRadius: "0.375rem",
                color: "var(--text-primary)",
                fontSize: "1rem",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                color: "var(--text-secondary)",
                fontSize: "0.875rem",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123 or user123"
              style={{
                width: "100%",
                padding: "0.75rem",
                backgroundColor: "var(--bg-tertiary)",
                border: `1px solid var(--border)`,
                borderRadius: "0.375rem",
                color: "var(--text-primary)",
                fontSize: "1rem",
              }}
            />
          </div>

          {error && (
            <div
              style={{
                padding: "0.75rem",
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                border: `1px solid var(--danger)`,
                borderRadius: "0.375rem",
                color: "var(--danger)",
                fontSize: "0.875rem",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              padding: "0.75rem",
              backgroundColor: "var(--primary)",
              color: "white",
              borderRadius: "0.375rem",
              fontWeight: "600",
              marginTop: "1rem",
              transition: "background-color 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "var(--primary-dark)")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "var(--primary)")}
          >
            Sign In
          </button>
        </form>

        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            borderRadius: "0.375rem",
            fontSize: "0.75rem",
            color: "var(--text-secondary)",
            lineHeight: "1.6",
          }}
        >
          <strong>Demo Credentials:</strong>
          <br />
          Admin: admin / admin123
          <br />
          User: user / user123
        </div>
      </div>
    </div>
  )
}
