"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { getJobsByUser } from "@/utils/jobs"

export default function FreelancerPublicProfile() {
  const { id } = useParams() // id = email do freelancer
  const [freelancer, setFreelancer] = useState(null)
  const [portfolio, setPortfolio] = useState([])
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    if (!id) return

    // pega todos os usuários
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const f = users.find((u) => u.email === id && u.role === "freelancer")

    if (f) {
      const savedPortfolio = JSON.parse(localStorage.getItem(`portfolio-${f.email}`) || "[]")
      const publishedJobs = getJobsByUser(f.email)

      setFreelancer(f)
      setPortfolio(savedPortfolio)
      setJobs(publishedJobs)
    }
  }, [id])

  if (!freelancer) {
    return (
      <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
        <p>Freelancer não encontrado.</p>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
      <h1>👩‍💻 {freelancer.name}</h1>
      <p style={{ color: "var(--muted)" }}>Email: {freelancer.email}</p>

      {/* Portfólio */}
      <h2 style={{ marginTop: 30 }}>📂 Portfólio</h2>
      {portfolio.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Nenhum trabalho publicado no portfólio ainda.</p>
      ) : (
        <ul>
          {portfolio.map((w) => (
            <li key={w.id}>
              <a href={w.link} target="_blank" style={{ color: "var(--accent)" }}>
                {w.title}
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Trabalhos publicados */}
      <h2 style={{ marginTop: 30 }}>📝 Trabalhos publicados</h2>
      {jobs.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Nenhum trabalho publicado ainda.</p>
      ) : (
        <div className="grid" style={{ marginTop: 10 }}>
          {jobs.map((job) => (
            <div key={job.id} className="card" style={{ padding: 20 }}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
