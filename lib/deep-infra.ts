"use server"

import { generateText } from "ai"
import { deepinfra } from "@ai-sdk/deepinfra"

export type ProgramSearchResult = {
  name: string
  provider: string
  description: string
  category: string
  benefits: string
  applicationUrl: string
  deadline: string | null
}

export async function searchStartupPrograms(query: string): Promise<ProgramSearchResult[]> {
  try {
    const prompt = `
      Search for startup programs matching the following query: "${query}"
      
      Return the results as a JSON array with the following structure:
      [
        {
          "name": "Program Name",
          "provider": "Provider Name",
          "description": "Brief description of the program",
          "category": "One of: CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE",
          "benefits": "Key benefits of the program",
          "applicationUrl": "URL to apply",
          "deadline": "Application deadline in YYYY-MM-DD format, or null if not available"
        }
      ]
      
      Return at most 5 results. Only return the JSON array, no other text.
    `

    const { text } = await generateText({
      model: deepinfra("mistralai/mixtral-8x7b-instruct-v0.1"),
      prompt,
      maxTokens: 2000,
    })

    // Extract JSON from the response
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      return []
    }

    const results = JSON.parse(jsonMatch[0]) as ProgramSearchResult[]
    return results
  } catch (error) {
    console.error("Error searching for startup programs:", error)
    return []
  }
}
