"use client"

import { useRouter } from "next/navigation"

export default function SelectRole() {
  const router = useRouter()

  function chooseRole(role) {
    const user = JSON.parse(localStorage.getItem("currentUser"))
    user.role = role
    localStorage.setItem("currentUser", JSON.stringify(user))
    router.push(`/${role}/dashboard`)
  }

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h1>Selecione seu tipo de conta</h1>
      <button onClick={() => chooseRole("freelancer")} className="button" style={{ width: "100%", margin: "10px 0" }}>
        Freelancer
      </button>
      <button onClick={() => chooseRole("empresa")} className="button" style={{ width: "100%", margin: "10px 0" }}>
        Empresa
      </button>
      <button onClick={() => chooseRole("pessoa")} className="button" style={{ width: "100%", margin: "10px 0" }}>
        Pessoa Física
      </button>
    </div>
  )
}
