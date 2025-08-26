"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useTheme } from "next-themes"

interface MiniorangeLogoProps {
  width?: number
  height?: number
  className?: string
}

export function MiniorangeLogo({ width = 200, height = 100, className = "" }: MiniorangeLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Light logo for dark mode, dark logo for light mode
  const logoSrc = resolvedTheme === "dark" ? "/miniorange-logo-white.png" : "/miniorange-logo-dark.png"

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={logoSrc}
          alt="MiniOrange Logo"
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  )
}
