"use client"

import { useEffect, useState } from "react"

import Image from "next/image"
import { useTheme } from "next-themes"

export function VulnconLogo({
  className = "",
  width = 200,
  height = 80,
}: { className?: string; width?: number; height?: number }) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const logoSrc = resolvedTheme === "dark" ? "/vulncon.png" : "/vulncon.png"

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={logoSrc || "/placeholder.svg"}
          alt="c0c0n Gandhinagar"
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  )
}
