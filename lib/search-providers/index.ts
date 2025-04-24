import { openaiProvider } from "./openai-provider"
import { deepInfraProvider } from "./deepinfra-provider"
import type { SearchProvider } from "@/lib/search-providers/types"

// Export types from our local types file
export * from "@/lib/search-providers/types"

const providers: SearchProvider[] = [openaiProvider, deepInfraProvider]

export function getSearchProviders(): SearchProvider[] {
  return providers
}

export function getSearchProvider(id: string): SearchProvider | undefined {
  return providers.find((provider) => provider.id === id)
}

export async function getDefaultSearchProvider(): Promise<SearchProvider> {
  // Return the first configured provider, or the first provider if none are configured
  for (const provider of providers) {
    const isConfigured = await provider.isConfigured()
    if (isConfigured) {
      return provider
    }
  }
  return providers[0]
}
