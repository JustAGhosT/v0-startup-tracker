"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { getSearchProviders, type SearchProvider } from "@/lib/search-providers"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Image from "next/image"

interface ProviderSelectorProps {
  selectedProviderId: string
  onProviderChange: (providerId: string) => void
}

export function ProviderSelector({ selectedProviderId, onProviderChange }: ProviderSelectorProps) {
  const [providers, setProviders] = useState<SearchProvider[]>([])
  const [configErrors, setConfigErrors] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const loadProviders = async () => {
      const availableProviders = getSearchProviders()
      setProviders(availableProviders)

      // Check which providers are configured
      const errors: Record<string, boolean> = {}
      for (const provider of availableProviders) {
        errors[provider.id] = !(await provider.isConfigured())
      }
      setConfigErrors(errors)
    }

    loadProviders()
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search Provider</CardTitle>
        <CardDescription>Select which AI provider to use for searching</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup value={selectedProviderId} onValueChange={onProviderChange}>
          {providers.map((provider) => (
            <div key={provider.id} className="mb-4 last:mb-0">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={provider.id} id={`provider-${provider.id}`} />
                <Label htmlFor={`provider-${provider.id}`} className="font-medium flex items-center gap-2">
                  <Image src={provider.icon || "/placeholder.svg"} alt={provider.name} width={20} height={20} />
                  {provider.name}
                </Label>
              </div>
              <div className="ml-6 text-sm text-muted-foreground mt-1">{provider.description}</div>

              {configErrors[provider.id] && (
                <Alert variant="destructive" className="mt-2 ml-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    API key not configured. Please set up the {provider.name} API key in your environment variables.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  )
}
