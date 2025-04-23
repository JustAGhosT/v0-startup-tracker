/**
 * Mock Data Configuration Utility
 *
 * This utility provides functions to manage mock data configuration,
 * including storing and retrieving mock data from local storage,
 * and toggling between mock and real data sources.
 */

// Constants
export const MOCK_CONFIG_KEY = "startup-tracker:mock-config"
export const MOCK_DATA_KEY_PREFIX = "startup-tracker:mock-data"

// Configuration interface
export interface MockConfig {
  enabled: boolean
  persistToLocalStorage: boolean
  mockNetworkDelay: number // in milliseconds
}

// Default configuration
export const DEFAULT_MOCK_CONFIG: MockConfig = {
  enabled: false,
  persistToLocalStorage: true,
  mockNetworkDelay: 300,
}

/**
 * Get the current mock configuration from local storage
 */
export function getMockConfig(): MockConfig {
  if (typeof window === "undefined") {
    return DEFAULT_MOCK_CONFIG
  }

  try {
    const storedConfig = localStorage.getItem(MOCK_CONFIG_KEY)
    return storedConfig ? JSON.parse(storedConfig) : DEFAULT_MOCK_CONFIG
  } catch (error) {
    console.error("Error retrieving mock config:", error)
    return DEFAULT_MOCK_CONFIG
  }
}

/**
 * Save the mock configuration to local storage
 */
export function saveMockConfig(config: MockConfig): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    localStorage.setItem(MOCK_CONFIG_KEY, JSON.stringify(config))
    // Dispatch an event so other components can react to the change
    window.dispatchEvent(new CustomEvent("mock-config-changed", { detail: config }))
  } catch (error) {
    console.error("Error saving mock config:", error)
  }
}

/**
 * Toggle the mock data mode
 */
export function toggleMockMode(): MockConfig {
  const currentConfig = getMockConfig()
  const newConfig = { ...currentConfig, enabled: !currentConfig.enabled }
  saveMockConfig(newConfig)
  return newConfig
}

/**
 * Check if mock mode is enabled
 */
export function isMockModeEnabled(): boolean {
  return getMockConfig().enabled
}

/**
 * Store mock data in local storage
 * @param entityType The type of entity (e.g., 'users', 'teams', 'programs')
 * @param data The data to store
 */
export function storeMockData<T>(entityType: string, data: T): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    const key = `${MOCK_DATA_KEY_PREFIX}:${entityType}`
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error(`Error storing mock ${entityType} data:`, error)
  }
}

/**
 * Retrieve mock data from local storage
 * @param entityType The type of entity (e.g., 'users', 'teams', 'programs')
 * @param defaultData Default data to return if no data is found
 */
export function retrieveMockData<T>(entityType: string, defaultData: T): T {
  if (typeof window === "undefined") {
    return defaultData
  }

  try {
    const key = `${MOCK_DATA_KEY_PREFIX}:${entityType}`
    const storedData = localStorage.getItem(key)
    return storedData ? JSON.parse(storedData) : defaultData
  } catch (error) {
    console.error(`Error retrieving mock ${entityType} data:`, error)
    return defaultData
  }
}

/**
 * Simulate network delay for mock data
 * This helps create a more realistic experience when using mock data
 */
export async function simulateNetworkDelay(): Promise<void> {
  const { mockNetworkDelay } = getMockConfig()
  if (mockNetworkDelay > 0) {
    await new Promise((resolve) => setTimeout(resolve, mockNetworkDelay))
  }
}

/**
 * Clear all mock data from local storage
 */
export function clearAllMockData(): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    // Get all keys in local storage
    const keys = Object.keys(localStorage)

    // Filter keys that start with our mock data prefix
    const mockDataKeys = keys.filter((key) => key.startsWith(MOCK_DATA_KEY_PREFIX))

    // Remove each mock data item
    mockDataKeys.forEach((key) => localStorage.removeItem(key))

    console.log("All mock data cleared from local storage")
  } catch (error) {
    console.error("Error clearing mock data:", error)
  }
}

/**
 * Reset mock data to default values
 * This will clear existing mock data and seed with fresh default data
 */
export function resetMockData(): void {
  if (typeof window === "undefined") {
    return
  }

  // Clear existing mock data
  clearAllMockData()

  // Re-seed with default data (will be implemented in mock-data.ts)
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("reset-mock-data"))
  }
}

/**
 * Get all mock data keys from local storage
 */
export function getAllMockDataKeys(): string[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    // Get all keys in local storage
    const keys = Object.keys(localStorage)

    // Filter keys that start with our mock data prefix
    const mockDataKeys = keys.filter((key) => key.startsWith(MOCK_DATA_KEY_PREFIX))

    // Extract the entity type from the key
    return mockDataKeys.map((key) => key.replace(`${MOCK_DATA_KEY_PREFIX}:`, ""))
  } catch (error) {
    console.error("Error getting mock data keys:", error)
    return []
  }
}

/**
 * Export all mock data to a JSON file
 */
export function exportAllMockData(): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    // Get all mock data keys
    const keys = getAllMockDataKeys()

    // Create an object to hold all mock data
    const allData: Record<string, any> = {}

    // Add configuration
    allData._config = getMockConfig()

    // Add all mock data
    keys.forEach((key) => {
      const data = retrieveMockData(key, null)
      if (data !== null) {
        allData[key] = data
      }
    })

    // Convert to JSON string
    const jsonString = JSON.stringify(allData, null, 2)

    // Create a blob and download link
    const blob = new Blob([jsonString], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `startup-tracker-mock-data-${new Date().toISOString().split("T")[0]}.json`

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Clean up
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error("Error exporting mock data:", error)
  }
}

/**
 * Export specific mock data entity to a JSON file
 * @param entityType The type of entity to export
 */
export function exportMockDataEntity(entityType: string): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    // Get the data for this entity
    const data = retrieveMockData(entityType, null)

    if (data === null) {
      console.error(`No data found for entity type: ${entityType}`)
      return
    }

    // Convert to JSON string
    const jsonString = JSON.stringify(data, null, 2)

    // Create a blob and download link
    const blob = new Blob([jsonString], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `startup-tracker-mock-data-${entityType}-${new Date().toISOString().split("T")[0]}.json`

    // Trigger download
    document.body.appendChild(link)
    link.click()

    // Clean up
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error(`Error exporting mock data for ${entityType}:`, error)
  }
}

/**
 * Import mock data from a JSON file
 * @param jsonData The JSON data to import
 * @param options Import options
 * @returns A result object with success status and message
 */
export function importMockData(
  jsonData: any,
  options: {
    replaceAll?: boolean
    entities?: string[]
  } = {},
): { success: boolean; message: string } {
  if (typeof window === "undefined") {
    return { success: false, message: "Cannot import mock data in server context" }
  }

  try {
    // Validate that the data is an object
    if (typeof jsonData !== "object" || jsonData === null) {
      return { success: false, message: "Invalid JSON data: expected an object" }
    }

    // If replaceAll is true, clear all existing mock data
    if (options.replaceAll) {
      clearAllMockData()
    }

    // Import configuration if present
    if (jsonData._config && options.replaceAll) {
      saveMockConfig({
        ...DEFAULT_MOCK_CONFIG,
        ...jsonData._config,
      })
    }

    // Determine which entities to import
    const entitiesToImport = options.entities || Object.keys(jsonData).filter((key) => key !== "_config")

    // Import each entity
    let importedCount = 0
    for (const entityType of entitiesToImport) {
      if (entityType === "_config") continue

      if (jsonData[entityType] !== undefined) {
        storeMockData(entityType, jsonData[entityType])
        importedCount++
      }
    }

    return {
      success: true,
      message: `Successfully imported ${importedCount} mock data entities`,
    }
  } catch (error: any) {
    return {
      success: false,
      message: `Error importing mock data: ${error.message}`,
    }
  }
}

/**
 * Parse and validate a JSON file for import
 * @param file The file to parse
 * @returns A promise that resolves to the parsed JSON data
 */
export function parseJsonFile(file: File): Promise<any> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target?.result as string)
        resolve(jsonData)
      } catch (error) {
        reject(new Error("Invalid JSON file"))
      }
    }

    reader.onerror = () => {
      reject(new Error("Error reading file"))
    }

    reader.readAsText(file)
  })
}
