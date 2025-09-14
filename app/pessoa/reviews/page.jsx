"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function PessoaReviews() {
  const allowed = useRole("pessoa")
  const [mounted, setMounted] = useState(false)
  const [reviews] = useState([
    { id: "r1", from: "Lucas Almeida", rating: 5, comment: "Cliente educado e organizado." },
    { id: "r2", from: "Maria Fernanda", rating: 4, comment: "Boa experiência de projeto." },
  ])

  useEffect(() => setMounted(true), [])
  if (!mounted || !allowed) return null

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>⭐ Minhas Avaliações</h1>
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
