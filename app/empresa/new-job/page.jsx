"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"
import { addJob, getJobsByUser, removeJob } from "@/utils/jobs"

export default function EmpresaNewJob() {
  const allowed = useRole("empresa")
  const [mounted, setMounted] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [area, setArea] = useState("")
  const [user, setUser] = useState(null)
  const [myJobs, setMyJobs] = useState([])

  useEffect(() => {
    setMounted(true)
    const u = localStorage.getItem("currentUser")
    if (u) {
      const parsed = JSON.parse(u)
      setUser(parsed)
      setMyJobs(getJobsByUser(parsed.email))
    }
  }, [])

  if (!mounted || !allowed) return null

  function publishJob(e) {
    e.preventDefault()
    if (!user) return

    const newJob = {
      id: Date.now().toString(),
      title,
      description,
      area,
      client: user.name,
      role: "empresa",
      createdBy: user.email,
      budget: "A combinar",
    }

    addJob(newJob)
    setMyJobs(getJobsByUser(user.email))
    setTitle("")
    setDescription("")
    setArea("")
  }

  function deleteJob(id) {
    removeJob(id)
    setMyJobs(getJobsByUser(user.email))
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>📝 Publicar Serviço</h1>
      <form onSubmit={publishJob} className="card" style={{ marginBottom: 30 }}>
        <div className="form-row">
          <label>Título</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Descrição</label>
          <textarea className="input" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Área</label>
          <input className="input" value={area} onChange={(e) => setArea(e.target.value)} />
        </div>
        <button className="button" style={{ width: "100%" }}>Publicar</button>
      </form>

      <h2>📌 Meus serviços publicados</h2>
      {myJobs.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Você ainda não publicou nenhum serviço.</p>
      ) : (
        <div className="grid">
          {myJobs.map((job) => (
            <div key={job.id} className="card" style={{ padding: 20 }}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>
              <button
                className="button"
                style={{ background: "crimson", border: "none", marginTop: 10 }}
                onClick={() => deleteJob(job.id)}
              >
                Excluir
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
