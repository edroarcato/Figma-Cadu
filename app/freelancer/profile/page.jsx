"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function FreelancerProfile() {
  const allowed = useRole("freelancer")
  const [mounted, setMounted] = useState(false)
  const [name, setName] = useState("Ana Souza")
  const [skills, setSkills] = useState("React, Node.js, MongoDB")

  useEffect(() => setMounted(true), [])
  if (!mounted || !allowed) return null

  function saveProfile(e) {
    e.preventDefault()
    alert("Perfil atualizado!")
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>👩‍💻 Meu Perfil</h1>
      <form onSubmit={saveProfile} className="card">
        <div className="form-row">
          <label>Nome</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Habilidades</label>
          <textarea
            className="input"
            rows="3"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>
        <button className="button" style={{ width: "100%" }}>Salvar alterações</button>
      </form>
    </main>
  )
}
