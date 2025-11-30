"use client"

import { toast as sonnerToast } from "sonner"

type ToastOptions = {
  title?: string
  description?: string
  variant?: "default" | "destructive"
}

function toast(options: ToastOptions | string) {
  // Support both object and string API
  if (typeof options === "string") {
    return sonnerToast(options)
  }

  const { title, description, variant = "default" } = options

  // Build the message - use title if available, otherwise description
  const message = title || description || ""

  // Build description - only include if both title and description exist
  const toastDescription = title && description ? description : undefined

  // Handle different variants
  if (variant === "destructive") {
    return sonnerToast.error(message, {
      description: toastDescription,
    })
  }

  return sonnerToast(message, {
    description: toastDescription,
  })
}

export function useToast() {
  return {
    toast,
  }
}
