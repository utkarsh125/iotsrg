"use client"

import Image from "next/image"

interface BsidesAgraLogoProps {
  width?: number
  height?: number
  className?: string
}

export function BsidesAgraLogo({ width = 100, height = 100, className = "" }: BsidesAgraLogoProps) {
  return (
    <Image
      src="/bsides-agra.png"
      alt="BSides Agra Logo"
      width={width}
      height={height}
      className={className}
      style={{ filter: "brightness(1)" }}
    />
  )
}
