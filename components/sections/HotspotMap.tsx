"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Hotspot } from "./Hotspot"
import type { Hotspot as HotspotType } from "@/lib/content/hotspots"

interface HotspotMapProps {
  imageSrc: string
  imageAlt: string
  naturalWidth: number
  naturalHeight: number
  hotspots: HotspotType[]
  onHotspotHover?: (anchor: string | null) => void
  selectedHotspotAnchor?: string | null
  shouldScale?: boolean
}

export function HotspotMap({ 
  imageSrc, 
  imageAlt, 
  naturalWidth, 
  naturalHeight, 
  hotspots,
  onHotspotHover,
  selectedHotspotAnchor,
  shouldScale = false
}: HotspotMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect()
        setDimensions({ width, height })
      }
    }

    updateDimensions()
    window.addEventListener("resize", updateDimensions)
    return () => window.removeEventListener("resize", updateDimensions)
  }, [])

  // Recalculate dimensions when shouldScale changes
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect()
        setDimensions({ width, height })
      }
    }

    // Wait for CSS transition to complete (500ms + 50ms buffer)
    const timeoutId = setTimeout(updateDimensions, 550)
    return () => clearTimeout(timeoutId)
  }, [shouldScale])

  const handleContainerLeave = () => {
    onHotspotHover?.(null)
  }

  return (
    <div 
      className={`transition-transform duration-500 origin-center ${shouldScale ? 'lg:scale-90' : 'scale-100'}`}
      onMouseLeave={handleContainerLeave}
    >
      <div ref={containerRef} className="relative w-full inline-block">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={imageAlt}
          width={naturalWidth}
          height={naturalHeight}
          priority
          className="w-full h-auto"
        />
        {dimensions.width > 0 && dimensions.height > 0 && (
          <div className="absolute inset-0">
            {hotspots.map((hotspot) => (
              <Hotspot
                key={hotspot.id}
                hotspot={hotspot}
                containerWidth={dimensions.width}
                containerHeight={dimensions.height}
                onHover={onHotspotHover}
                isSelected={selectedHotspotAnchor === hotspot.anchor}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
