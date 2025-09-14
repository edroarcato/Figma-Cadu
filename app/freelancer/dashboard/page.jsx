"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"
import { getJobs, removeJob } from "@/utils/jobs"

export default function FreelancerDashboard() {
  const allowed = useRole("freelancer")
  const [mounted, setMounted] = useState(false)
  const [jobs, setJobs] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    setMounted(true)
    const u = localStorage.getItem("currentUser")
    if (u) {
      const parsed = JSON.parse(u)
      setUser(parsed)
      setJobs(getJobs())
    }
  }, [])

  if (!mounted || !allowed) return null

  function deleteJob(id) {
    removeJob(id)
    setJobs(getJobs())
  }

  function applyJob(job) {
    alert(`Você se candidatou ao projeto: ${job.title}`)
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>🎯 Oportunidades disponíveis</h1>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>
        Projetos publicados por empresas e pessoas físicas.
      </p>

      {jobs.length === 0 ? (
        <p>Nenhum projeto disponível ainda.</p>
      ) : (
        <div className="grid">
          {jobs.map((job) => (
            <div key={job.id} className="card" style={{ padding: 20 }}>
              <h3>{job.title}</h3>
              <p style={{ margin: "6px 0", color: "var(--muted)" }}>
                Publicado por: {job.client} ({job.role})
              </p>
              <p>{job.description}</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>

              {user && job.createdBy === user.email ? (
                <button
                  className="button"
                  style={{ background: "crimson", border: "none", marginTop: 10 }}
                  onClick={() => deleteJob(job.id)}
                >
                  Excluir
                </button>
              ) : (
                <button
                  className="button"
                  style={{ marginTop: 10 }}
                  onClick={() => applyJob(job)}
                >
                  Candidatar-se
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
