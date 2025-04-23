"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Database } from "lucide-react"
import { getMockConfig } from "@/lib/mock-config"

export function MockDataStatus() {
  const [isMockEnabled, setIsMockEnabled] = useState(false)

  useEffect(() => {
    // Check if mock mode is enabled
    const config = getMockConfig()
    setIsMockEnabled(config.enabled)

    // Listen for changes to mock config
    const handleConfigChange = (event: CustomEvent) => {
      setIsMockEnabled(event.detail.enabled)
    }

    window.addEventListener("mock-config-changed", handleConfigChange as EventListener)
    return () => {
      window.removeEventListener("mock-config-changed", handleConfigChange as EventListener)
    }
  }, [])

  // Only show in development mode
  if (process.env.NODE_ENV !== "development") {
    return null
  }

  if (!isMockEnabled) {
    return null
  }

  return (
    <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200 gap-1">
      <Database className="h-3 w-3" />
      Mock Data
    </Badge>
  )
}
