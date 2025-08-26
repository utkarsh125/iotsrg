"use client"

import Image from "next/image"

export function NullconLogo({
  className = "",
  width = 200,
  height = 80,
}: { className?: string; width?: number; height?: number }) {
  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image src="/nullcon-all.png" alt="Nullcon Goa" width={width} height={height} className="object-contain" />
      </div>
    </div>
  )
}
