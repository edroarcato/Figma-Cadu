"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Login() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  function handleLogin(e) {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      alert("Usuário ou senha incorretos.")
      return
    }

    localStorage.setItem("currentUser", JSON.stringify(user))

    if (user.role === "freelancer") router.push("/freelancer/dashboard")
    if (user.role === "empresa") router.push("/empresa/dashboard")
    if (user.role === "pessoa") router.push("/pessoa/dashboard")
  }

  return (
    <main style={{ maxWidth: 400, margin: "60px auto", padding: "0 20px" }}>
      <h1 style={{ textAlign: "center" }}>Entrar</h1>
      <form onSubmit={handleLogin} className="card" style={{ marginTop: 20 }}>
        <div className="form-row">
          <label>Email</label>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Senha</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="button" style={{ width: "100%", marginTop: 10 }}>Entrar</button>
      </form>
    </main>
  )
}
