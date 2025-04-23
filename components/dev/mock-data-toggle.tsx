"use client"

import { useEffect, useState } from "react"
import {
  getMockConfig,
  saveMockConfig,
  toggleMockMode,
  resetMockData,
  clearAllMockData,
  type MockConfig,
} from "@/lib/mock-config"
import { initializeMockData } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Database, Loader2, Settings, FileText } from "lucide-react"
import { MockDataEditor } from "./mock-data-editor"

export function MockDataToggle() {
  const [config, setConfig] = useState<MockConfig>(getMockConfig())
  const [isOpen, setIsOpen] = useState(false)
  const [isInitializing, setIsInitializing] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const [isClearing, setIsClearing] = useState(false)
  const [isEditorOpen, setIsEditorOpen] = useState(false)

  // Update config when it changes in local storage
  useEffect(() => {
    const handleConfigChange = (event: CustomEvent) => {
      setConfig(event.detail)
    }

    window.addEventListener("mock-config-changed", handleConfigChange as EventListener)
    return () => {
      window.removeEventListener("mock-config-changed", handleConfigChange as EventListener)
    }
  }, [])

  // Initialize mock data when enabled
  useEffect(() => {
    if (config.enabled && config.persistToLocalStorage) {
      initializeMockData()
    }
  }, [config.enabled, config.persistToLocalStorage])

  const handleToggle = () => {
    toggleMockMode()
    setConfig(getMockConfig())
  }

  const handleConfigChange = (updates: Partial<MockConfig>) => {
    const newConfig = { ...config, ...updates }
    saveMockConfig(newConfig)
    setConfig(newConfig)
  }

  const handleInitializeMockData = async () => {
    setIsInitializing(true)
    try {
      await initializeMockData()
    } finally {
      setIsInitializing(false)
    }
  }

  const handleResetMockData = async () => {
    setIsResetting(true)
    try {
      resetMockData()
    } finally {
      setIsResetting(false)
    }
  }

  const handleClearMockData = async () => {
    setIsClearing(true)
    try {
      clearAllMockData()
    } finally {
      setIsClearing(false)
    }
  }

  // Only show in development mode
  if (process.env.NODE_ENV !== "development") {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={config.enabled ? "default" : "outline"}
              size="icon"
              onClick={handleToggle}
              className="rounded-full shadow-lg"
            >
              <Database className={`h-5 w-5 ${config.enabled ? "text-white" : ""}`} />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{config.enabled ? "Using Mock Data" : "Using Real Data"}</p>
            <p className="text-xs text-muted-foreground">Click to toggle</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <div className="absolute -right-2 -top-2 flex flex-col gap-1">
        <Button
          variant="outline"
          size="icon"
          className="h-5 w-5 rounded-full border-2 border-background p-0 shadow-sm"
          onClick={() => setIsOpen(true)}
        >
          <Settings className="h-3 w-3" />
          <span className="sr-only">Mock Data Settings</span>
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="h-5 w-5 rounded-full border-2 border-background p-0 shadow-sm"
          onClick={() => setIsEditorOpen(true)}
        >
          <FileText className="h-3 w-3" />
          <span className="sr-only">Mock Data Editor</span>
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Mock Data Settings</DialogTitle>
            <DialogDescription>Configure how mock data is used in the application.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="mock-enabled" className="flex flex-col gap-1">
                <span>Use Mock Data</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Toggle between mock and real data sources
                </span>
              </Label>
              <Switch
                id="mock-enabled"
                checked={config.enabled}
                onCheckedChange={(checked) => handleConfigChange({ enabled: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="persist-storage" className="flex flex-col gap-1">
                <span>Persist to Local Storage</span>
                <span className="font-normal text-xs text-muted-foreground">Save mock data between sessions</span>
              </Label>
              <Switch
                id="persist-storage"
                checked={config.persistToLocalStorage}
                onCheckedChange={(checked) => handleConfigChange({ persistToLocalStorage: checked })}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="network-delay" className="flex flex-col gap-1">
                <span>Simulated Network Delay (ms)</span>
                <span className="font-normal text-xs text-muted-foreground">Simulate real network conditions</span>
              </Label>
              <Input
                id="network-delay"
                type="number"
                min={0}
                max={5000}
                value={config.mockNetworkDelay}
                onChange={(e) => handleConfigChange({ mockNetworkDelay: Number.parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-col gap-2">
            <div className="flex gap-2 w-full">
              <Button variant="outline" onClick={handleInitializeMockData} className="flex-1" disabled={isInitializing}>
                {isInitializing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Initialize Mock Data
              </Button>
              <Button variant="outline" onClick={handleResetMockData} className="flex-1" disabled={isResetting}>
                {isResetting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Reset Mock Data
              </Button>
            </div>
            <Button variant="destructive" onClick={handleClearMockData} disabled={isClearing}>
              {isClearing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Clear All Mock Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mock Data Editor Dialog */}
      <MockDataEditor open={isEditorOpen} onOpenChange={setIsEditorOpen} />
    </div>
  )
}
