"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function EmpresaReviews() {
  const allowed = useRole("empresa")
  const [mounted, setMounted] = useState(false)
  const [reviews] = useState([
    { id: "r1", from: "Ana Souza", rating: 5, comment: "Excelente comunicação!" },
    { id: "r2", from: "João Pereira", rating: 4, comment: "Bom cliente, pagamento em dia." },
  ])

  useEffect(() => setMounted(true), [])
  if (!mounted || !allowed) return null

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>⭐ Avaliações da Empresa</h1>
      <div className="grid">
        {reviews.map((r) => (
          <div key={r.id} className="card" style={{ padding: 20 }}>
            <h3>De: {r.from}</h3>
            <p style={{ fontSize: "18px" }}>{"⭐".repeat(r.rating)} ({r.rating}/5)</p>
            <p style={{ color: "var(--muted)" }}>{r.comment}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
