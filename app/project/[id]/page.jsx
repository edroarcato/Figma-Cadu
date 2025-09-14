"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"

export default function ProjectDetails() {
  const { id } = useParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [role, setRole] = useState(null)

  // 🔹 Mock de projetos (em um backend real viriam do banco)
  const projects = [
    {
      id: "j1",
      title: "Landing Page Moderna",
      description: "Criar uma landing page institucional em React com responsividade.",
      client: "Empresa X",
      budget: "R$ 3.000",
    },
    {
      id: "j2",
      title: "Correção em WordPress",
      description: "Atualização de plugins, correção de bugs e reforço de segurança.",
      client: "Carlos Oliveira",
      budget: "R$ 800",
    },
    {
      id: "f1",
      title: "Perfil - Ana Souza",
      description: "Frontend e APIs modernas com React + Node.js.",
      client: "Ana Souza",
      budget: "Disponível para combinar",
    },
  ]

  useEffect(() => {
    setMounted(true)
    const user = localStorage.getItem("currentUser")
    if (user) {
      setRole(JSON.parse(user).role)
    } else {
      router.replace("/login")
    }
  }, [router])

  if (!mounted) return null

  const project = projects.find((p) => p.id === id)
  if (!project) return <p style={{ padding: 20 }}>Projeto não encontrado.</p>

  function handleAction() {
    if (role === "freelancer") {
      alert("Você se candidatou a este trabalho! 🚀")
    } else {
      alert("Você iniciou a contratação deste freelancer! ✅")
    }
    router.push(`/${role}/dashboard`)
  }

  return (
    <div style={{ display: "flex" }}>
      <main style={{ flex: 1, padding: 30 }}>
        <h1>{project.title}</h1>
        <p style={{ color: "var(--muted)", marginBottom: 12 }}>
          Publicado por: <b>{project.client}</b>
        </p>
        <p style={{ marginBottom: 12 }}>{project.description}</p>
        <p><b>Orçamento:</b> {project.budget}</p>

        <button className="button" style={{ marginTop: 20 }} onClick={handleAction}>
          {role === "freelancer" ? "Candidatar-se" : "Contratar"}
        </button>
      </main>
    </div>
  )
}
