"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { getJobsByUser } from "@/utils/jobs"

export default function PessoaPublicProfile() {
  const { id } = useParams() // id = email da pessoa física
  const [pessoa, setPessoa] = useState(null)
  const [jobs, setJobs] = useState([])
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    if (!id) return

    // busca pessoa no localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const p = users.find((u) => u.email === id && u.role === "pessoa")

    if (p) {
      setPessoa(p)
      setJobs(getJobsByUser(p.email))

      // simulação: avaliações salvas ou mockadas
      const mockReviews = [
        { id: "r1", from: "Lucas Almeida", rating: 5, comment: "Cliente muito organizado!" },
        { id: "r2", from: "Maria Fernanda", rating: 4, comment: "Boa comunicação." },
      ]
      setReviews(mockReviews)
    }
  }, [id])

  if (!pessoa) {
    return (
      <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
        <p>Pessoa física não encontrada.</p>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
      <h1>🙋‍♂️ {pessoa.name}</h1>
      <p style={{ color: "var(--muted)" }}>Email: {pessoa.email}</p>

      {/* Serviços publicados */}
      <h2 style={{ marginTop: 30 }}>📝 Serviços publicados</h2>
      {jobs.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Nenhum serviço publicado ainda.</p>
      ) : (
        <div className="grid">
          {jobs.map((job) => (
            <div key={job.id} className="card" style={{ padding: 20 }}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>
            </div>
          ))}
        </div>
      )}

      {/* Avaliações */}
      <h2 style={{ marginTop: 30 }}>⭐ Avaliações</h2>
      {reviews.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Ainda sem avaliações.</p>
      ) : (
        <div className="grid">
          {reviews.map((r) => (
            <div key={r.id} className="card" style={{ padding: 20 }}>
              <h3>De: {r.from}</h3>
              <p>{"⭐".repeat(r.rating)} ({r.rating}/5)</p>
              <p style={{ color: "var(--muted)" }}>{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
