"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function PessoaProfile() {
  const allowed = useRole("pessoa")
  const [mounted, setMounted] = useState(false)
  const [name, setName] = useState("Carlos Oliveira")
  const [serviceNeed, setServiceNeed] = useState("Aplicativo de entregas")

  useEffect(() => setMounted(true), [])
  if (!mounted || !allowed) return null

  function saveProfile(e) {
    e.preventDefault()
    alert("Perfil salvo com sucesso!")
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>🙋‍♂️ Meu Perfil</h1>
      <form onSubmit={saveProfile} className="card">
        <div className="form-row">
          <label>Nome</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Área de serviço</label>
          <input className="input" value={serviceNeed} onChange={(e) => setServiceNeed(e.target.value)} />
        </div>
        <button className="button" style={{ width: "100%" }}>Salvar alterações</button>
      </form>
    </main>
  )
}
