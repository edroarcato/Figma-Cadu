"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function Home() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const u = localStorage.getItem("currentUser")
    if (u) setUser(JSON.parse(u))
  }, [])

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px", textAlign: "center" }}>
      <h1>🚀 Bem-vindo ao FreeTech</h1>
      <p style={{ marginTop: 10, marginBottom: 30, color: "var(--muted)" }}>
        Conectamos <b>freelancers</b>, <b>empresas</b> e <b>pessoas físicas</b> para projetos de tecnologia.
      </p>

      {!user ? (
        <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
          <Link href="/login"><button className="button">Entrar</button></Link>
          <Link href="/register"><button className="button">Registrar</button></Link>
        </div>
      ) : (
        <p style={{ marginTop: 20 }}>Você está logado como <b>{user.role}</b>.</p>
      )}
    </main>
  )
}
