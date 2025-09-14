"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Register() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("freelancer")

  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  function handleRegister(e) {
    e.preventDefault()

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    if (users.some((u) => u.email === email)) {
      alert("Esse email já está cadastrado.")
      return
    }

    const newUser = { name, email, password, role }
    localStorage.setItem("users", JSON.stringify([...users, newUser]))
    localStorage.setItem("currentUser", JSON.stringify(newUser))

    if (role === "freelancer") router.push("/freelancer/dashboard")
    if (role === "empresa") router.push("/empresa/dashboard")
    if (role === "pessoa") router.push("/pessoa/dashboard")
  }

  return (
    <main style={{ maxWidth: 400, margin: "60px auto", padding: "0 20px" }}>
      <h1 style={{ textAlign: "center" }}>Criar Conta</h1>
      <form onSubmit={handleRegister} className="card" style={{ marginTop: 20 }}>
        <div className="form-row">
          <label>Nome</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Senha</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Tipo de Conta</label>
          <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="freelancer">Freelancer</option>
            <option value="empresa">Empresa</option>
            <option value="pessoa">Pessoa Física</option>
          </select>
        </div>
        <button className="button" style={{ width: "100%", marginTop: 10 }}>Registrar</button>
      </form>
    </main>
  )
}
