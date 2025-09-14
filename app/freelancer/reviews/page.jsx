"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function FreelancerReviews() {
  const allowed = useRole("freelancer")
  const [mounted, setMounted] = useState(false)
  const [reviews] = useState([
    { id: "r1", from: "Empresa X", rating: 5, comment: "Excelente trabalho!" },
    { id: "r2", from: "Carlos Oliveira", rating: 4, comment: "Cumpriu o prazo direitinho." },
  ])

  useEffect(() => setMounted(true), [])
  if (!mounted || !allowed) return null

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>⭐ Minhas Avaliações</h1>
      {reviews.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Você ainda não recebeu avaliações.</p>
      ) : (
        <div className="grid">
          {reviews.map((r) => (
            <div key={r.id} className="card" style={{ padding: 20 }}>
              <h3>De: {r.from}</h3>
              <p style={{ fontSize: "18px" }}>{"⭐".repeat(r.rating)} ({r.rating}/5)</p>
              <p style={{ color: "var(--muted)" }}>{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
