"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function EmpresaProfile() {
  const allowed = useRole("empresa")
  const [mounted, setMounted] = useState(false)
  const [name, setName] = useState("Tech Solutions")
  const [area, setArea] = useState("Desenvolvimento Web")

  useEffect(() => setMounted(true), [])
  if (!mounted || !allowed) return null

  function saveProfile(e) {
    e.preventDefault()
    alert("Perfil atualizado com sucesso!")
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>🏢 Perfil da Empresa</h1>
      <form onSubmit={saveProfile} className="card">
        <div className="form-row">
          <label>Nome da Empresa</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Área de Atuação</label>
          <input className="input" value={area} onChange={(e) => setArea(e.target.value)} />
        </div>
        <button className="button" style={{ width: "100%" }}>Salvar alterações</button>
      </form>
    </main>
  )
}
