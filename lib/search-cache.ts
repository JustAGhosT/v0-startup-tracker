import type { SearchResult } from "@/lib/search-providers/types"

const CACHE_KEY_PREFIX = "startup-tracker:search-cache:"
const HISTORY_KEY = "startup-tracker:search-history"
const MAX_CACHE_AGE_MS = 24 * 60 * 60 * 1000 // 24 hours
const MAX_HISTORY_ITEMS = 20

export function cacheSearchResult(result: SearchResult): void {
  if (typeof window === "undefined") return

  try {
    // Create a cache key based on the query and filters
    const cacheKey = createCacheKey(result.query, result.filters)

    // Store the result in localStorage
    localStorage.setItem(`${CACHE_KEY_PREFIX}${cacheKey}`, JSON.stringify(result))

    // Add to search history
    addToSearchHistory({
      query: result.query,
      provider: result.provider,
      timestamp: result.timestamp,
      resultCount: result.programs.length,
      filters: result.filters,
    })
  } catch (error) {
    console.error("Error caching search result:", error)
  }
}

export function getCachedSearchResult(query: string, filters?: any): SearchResult | null {
  if (typeof window === "undefined") return null

  try {
    const cacheKey = createCacheKey(query, filters)
    const cachedData = localStorage.getItem(`${CACHE_KEY_PREFIX}${cacheKey}`)

    if (!cachedData) return null

    const result = JSON.parse(cachedData) as SearchResult

    // Check if the cache is still valid (not expired)
    const now = Date.now()
    if (now - result.timestamp > MAX_CACHE_AGE_MS) {
      // Cache expired, remove it
      localStorage.removeItem(`${CACHE_KEY_PREFIX}${cacheKey}`)
      return null
    }

    return result
  } catch (error) {
    console.error("Error retrieving cached search result:", error)
    return null
  }
}

export function clearSearchCache(): void {
  if (typeof window === "undefined") return

  try {
    // Get all keys in localStorage
    const keys = Object.keys(localStorage)

    // Filter keys that start with our cache prefix
    const cacheKeys = keys.filter((key) => key.startsWith(CACHE_KEY_PREFIX))

    // Remove each cache item
    cacheKeys.forEach((key) => localStorage.removeItem(key))

    console.log(`Cleared ${cacheKeys.length} cached search results`)
  } catch (error) {
    console.error("Error clearing search cache:", error)
  }
}

export interface SearchHistoryItem {
  query: string
  provider: string
  timestamp: number
  resultCount: number
  filters?: any
}

export function addToSearchHistory(item: SearchHistoryItem): void {
  if (typeof window === "undefined") return

  try {
    // Get existing history
    const history = getSearchHistory()

    // Check if this query already exists in history
    const existingIndex = history.findIndex(
      (h) => h.query === item.query && JSON.stringify(h.filters || {}) === JSON.stringify(item.filters || {}),
    )

    // If it exists, remove it (we'll add it back at the top)
    if (existingIndex !== -1) {
      history.splice(existingIndex, 1)
    }

    // Add the new item at the beginning
    history.unshift(item)

    // Limit history size
    if (history.length > MAX_HISTORY_ITEMS) {
      history.pop()
    }

    // Save back to localStorage
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))

    // Dispatch an event to notify other components
    window.dispatchEvent(new CustomEvent("search-history-updated"))
  } catch (error) {
    console.error("Error adding to search history:", error)
  }
}

export function getSearchHistory(): SearchHistoryItem[] {
  if (typeof window === "undefined") return []

  try {
    const historyData = localStorage.getItem(HISTORY_KEY)
    return historyData ? JSON.parse(historyData) : []
  } catch (error) {
    console.error("Error retrieving search history:", error)
    return []
  }
}

export function clearSearchHistory(): void {
  if (typeof window === "undefined") return

  try {
    localStorage.removeItem(HISTORY_KEY)

    // Dispatch an event to notify other components
    window.dispatchEvent(new CustomEvent("search-history-updated"))
  } catch (error) {
    console.error("Error clearing search history:", error)
  }
}

// Helper function to create a consistent cache key
function createCacheKey(query: string, filters?: any): string {
  const normalizedQuery = query.trim().toLowerCase()
  const filtersString = filters ? JSON.stringify(filters) : ""
  return `${normalizedQuery}:${filtersString}`
}
