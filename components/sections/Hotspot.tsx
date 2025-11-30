"use client"

import type React from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { scrollToAnchor } from "@/lib/utils/scroll"
import type { Hotspot as HotspotType } from "@/lib/content/hotspots"

interface HotspotProps {
  hotspot: HotspotType
  containerWidth: number
  containerHeight: number
  onHover?: (anchor: string | null) => void
  isSelected?: boolean
}

export function Hotspot({ hotspot, containerWidth, containerHeight, onHover, isSelected }: HotspotProps) {
  const handleClick = () => {
    scrollToAnchor(hotspot.anchor)
  }

  const handleMouseEnter = () => {
    onHover?.(hotspot.anchor)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleClick()
    }
  }

  const left = (hotspot.xPct / 100) * containerWidth
  const top = (hotspot.yPct / 100) * containerHeight

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onKeyDown={handleKeyDown}
            aria-label={`${hotspot.label}: ${hotspot.description}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 group touch-manipulation"
            style={{ left: `${left}px`, top: `${top}px` }}
          >
            <span className="relative flex h-6 w-6 sm:h-8 sm:w-8 md:h-6 md:w-6 items-center justify-center">
              <span className={`absolute inline-flex h-full w-full rounded-full bg-accent transition-opacity ${isSelected ? 'animate-ping opacity-100' : 'animate-ping opacity-75 group-hover:opacity-100'}`} />
              <span className={`relative inline-flex rounded-full bg-accent ring-2 ring-background transition-all ${isSelected ? 'h-4 w-4 sm:h-5 sm:w-5 scale-125' : 'h-3 w-3 sm:h-4 sm:w-4 group-hover:scale-125'}`} />
            </span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs text-xs sm:text-sm">
          <p className="font-semibold">{hotspot.label}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">{hotspot.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
