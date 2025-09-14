"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export function useRole(requiredRole) {
  const router = useRouter()
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (!user) {
      router.replace("/login")
      return
    }
    const parsed = JSON.parse(user)
    if (parsed.role !== requiredRole) {
      router.replace(`/${parsed.role}/dashboard`)
      return
    }
    setAllowed(true)
  }, [requiredRole, router])

  return allowed
}
