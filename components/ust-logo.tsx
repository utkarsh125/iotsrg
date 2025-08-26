"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useTheme } from "next-themes"

interface UstLogoProps {
  width?: number
  height?: number
  className?: string
}

export function UstLogo({ width = 50, height = 50, className = "" }: UstLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Light logo for dark mode, dark logo for light mode
  const logoSrc = resolvedTheme === "dark" ? "/UST-light.png" : "/UST-dark.png"

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={logoSrc}
          alt="UST Logo"
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  )
}
