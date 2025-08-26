"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function CracLearningLogo({
  className = "",
  width = 150,
  height = 70,
}: { className?: string; width?: number; height?: number }) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const logoSrc = resolvedTheme === "dark" ? "/craclearning-dark.png" : "/craclearning-light.png"

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={logoSrc || "/placeholder.svg"}
          alt="CRAC Learning"
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  )
}
