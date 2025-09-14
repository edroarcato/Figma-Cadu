"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function PessoaDashboard() {
  const allowed = useRole("pessoa")
  const [mounted, setMounted] = useState(false)
  const [freelancers, setFreelancers] = useState([])

  useEffect(() => {
    setMounted(true)
    if (allowed) {
      const fakeFreelancers = [
        { id: "f3", name: "Lucas Almeida", email: "lucas@email.com", skills: ["Backend", "APIs"] },
        { id: "f4", name: "Maria Fernanda", email: "maria@email.com", skills: ["Mobile", "React Native"] },
      ]

      const withPortfolios = fakeFreelancers.map((f) => {
        const portfolio = JSON.parse(localStorage.getItem(`portfolio-${f.email}`) || "[]")
        return { ...f, portfolio }
      })

      setFreelancers(withPortfolios)
    }
  }, [allowed])

  if (!mounted || !allowed) return null

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>🙋‍♂️ Painel da Pessoa Física</h1>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>
        Veja freelancers disponíveis e seus trabalhos.
      </p>

      <div className="grid">
        {freelancers.map((f) => (
          <div key={f.id} className="card" style={{ padding: 20 }}>
            <h3>
              <a href={`/freelancer/${f.email}`} style={{ color: "var(--accent)", textDecoration: "none" }}>
                {f.name}
              </a>
            </h3>
            <p><b>Habilidades:</b> {f.skills.join(", ")}</p>

            {f.portfolio.length > 0 ? (
              <div style={{ marginTop: 10 }}>
                <h4>Portfólio:</h4>
                <ul>
                  {f.portfolio.map((w) => (
                    <li key={w.id}>
                      <a href={w.link} target="_blank" style={{ color: "var(--accent)" }}>
                        {w.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Sem trabalhos publicados ainda.</p>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}
