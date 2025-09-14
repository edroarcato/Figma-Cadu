"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function FreelancerPortfolio() {
  const allowed = useRole("freelancer")
  const [mounted, setMounted] = useState(false)
  const [works, setWorks] = useState([])
  const [title, setTitle] = useState("")
  const [link, setLink] = useState("")
  const [user, setUser] = useState(null)

  useEffect(() => {
    setMounted(true)
    const u = localStorage.getItem("currentUser")
    if (u) {
      const parsed = JSON.parse(u)
      setUser(parsed)
      const saved = JSON.parse(localStorage.getItem(`portfolio-${parsed.email}`) || "[]")
      setWorks(saved)
    }
  }, [])

  if (!mounted || !allowed) return null

  function addWork(e) {
    e.preventDefault()
    if (!title || !link || !user) return

    const newWork = { id: Date.now().toString(), title, link }
    const updated = [...works, newWork]
    setWorks(updated)
    localStorage.setItem(`portfolio-${user.email}`, JSON.stringify(updated))

    setTitle("")
    setLink("")
  }

  function deleteWork(id) {
    const updated = works.filter((w) => w.id !== id)
    setWorks(updated)
    localStorage.setItem(`portfolio-${user.email}`, JSON.stringify(updated))
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>📂 Meu Portfólio</h1>
      <form onSubmit={addWork} className="card" style={{ marginBottom: 20 }}>
        <h3>Adicionar trabalho</h3>
        <div className="form-row">
          <label>Título</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Link</label>
          <input className="input" value={link} onChange={(e) => setLink(e.target.value)} />
        </div>
        <button className="button" style={{ width: "100%" }}>Adicionar</button>
      </form>

      {works.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Nenhum trabalho adicionado ainda.</p>
      ) : (
        <div className="grid">
          {works.map((work) => (
            <div key={work.id} className="card" style={{ padding: 20 }}>
              <h3>{work.title}</h3>
              <a href={work.link} target="_blank" style={{ color: "var(--accent)" }}>
                Ver trabalho
              </a>
              <div style={{ marginTop: 10 }}>
                <button
                  className="button"
                  style={{ background: "crimson", border: "none" }}
                  onClick={() => deleteWork(work.id)}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
