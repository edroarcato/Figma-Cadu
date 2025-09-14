"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Header() {
  const path = usePathname()
  const router = useRouter()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem("currentUser")
    setUser(stored ? JSON.parse(stored) : null)
  }, [path])

  function handleLogout() {
    localStorage.removeItem("currentUser")
    setUser(null)
    router.push("/login")
  }

  const menus = {
    freelancer: [
      { href: "/freelancer/dashboard", label: "Dashboard" },
      { href: "/freelancer/profile", label: "Perfil" },
      { href: "/freelancer/portfolio", label: "Portfólio" },
      { href: "/freelancer/reviews", label: "Avaliações" },
    ],
    empresa: [
      { href: "/empresa/dashboard", label: "Dashboard" },
      { href: "/empresa/profile", label: "Perfil" },
      { href: "/empresa/new-job", label: "Publicar Serviço" },
      { href: "/empresa/reviews", label: "Avaliações" },
    ],
    pessoa: [
      { href: "/pessoa/dashboard", label: "Dashboard" },
      { href: "/pessoa/profile", label: "Perfil" },
      { href: "/pessoa/new-job", label: "Contratar Serviço" },
      { href: "/pessoa/reviews", label: "Avaliações" },
    ],
  }

  return (
    <header
      style={{
        padding: "16px 40px",
        borderBottom: "1px solid #e5e5e5",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <Link href="/" style={{ fontWeight: "bold", fontSize: 22, color: "#333", textDecoration: "none" }}>
          FreeTech
        </Link>

        <nav>
          <ul style={{ display: "flex", gap: 24, margin: 0, padding: 0, listStyle: "none" }}>
            {user ? (
              <>
                {menus[user.role].map((m) => (
                  <li key={m.href}>
                    <Link
                      href={m.href}
                      style={{
                        textDecoration: "none",
                        fontWeight: path === m.href ? "bold" : "normal",
                        color: path === m.href ? "#0070f3" : "#444",
                      }}
                    >
                      {m.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: "transparent",
                      border: "1px solid red",
                      borderRadius: 6,
                      padding: "6px 12px",
                      cursor: "pointer",
                      color: "red",
                      fontWeight: 600,
                    }}
                  >
                    Sair
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" style={{ color: "#444" }}>Entrar</Link>
                </li>
                <li>
                  <Link href="/register" style={{ color: "#444" }}>Cadastrar</Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
