"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useTheme } from "next-themes"

interface BsidesAhmedabadLogoProps {
  width?: number
  height?: number
  className?: string
}

export function BsidesAhmedabadLogo({ width = 200, height = 100, className = "" }: BsidesAhmedabadLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const logoSrc = resolvedTheme === "dark" ? "/bsides-ahmedabad-light.png" : "/bsides-ahmedabad-dark.png"

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={logoSrc}
          alt="BSides Ahmedabad Logo"
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  )
}
