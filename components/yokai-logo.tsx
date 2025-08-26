"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function YokaiLogo({
  className = "",
  width = 150,
  height = 50,
}: { className?: string; width?: number; height?: number }) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const logoSrc = resolvedTheme === "dark" ? "/yokai-dark.png" : "/yokai-light.png"

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={logoSrc || "/placeholder.svg"}
          alt="Yokai Network"
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  )
}
