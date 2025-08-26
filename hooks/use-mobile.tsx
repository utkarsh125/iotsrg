"use client"

import { useState, useEffect } from "react"

export function useMobile(breakpoint = 1024) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if window is defined (client-side)
    if (typeof window !== "undefined") {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < breakpoint)
      }

      // Initial check
      checkMobile()

      // Add event listener
      window.addEventListener("resize", checkMobile, { passive: true })

      // Clean up
      return () => window.removeEventListener("resize", checkMobile)
    }
  }, [breakpoint])

  return isMobile
}
