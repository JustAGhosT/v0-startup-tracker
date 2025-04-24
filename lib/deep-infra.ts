"use server"

import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { getOpenAIConfig } from "./env"

export type StartupProgram = {
  name: string
  provider: string
  description: string
  category: string
  benefits: string
  applicationUrl: string
  deadline: string | null
}

export async function searchStartupPrograms(query: string): Promise<StartupProgram[]> {
  try {
    const { apiKey, organizationId } = getOpenAIConfig()

    if (!apiKey) {
      throw new Error("OpenAI API key is not configured. Please set the OPENAI_API_KEY environment variable.")
    }

    const prompt = `
      I need you to search the web for current startup programs, accelerators, grants, and resources that match the following query: "${query}"
      
      Please focus on:
      1. Programs that are currently active and accepting applications
      2. Specific details about eligibility requirements
      3. Application deadlines if available
      4. Concrete benefits (funding amounts, services, mentorship)
      5. Verified application links
      
      For each program, provide:
      - The official name of the program
      - The organization providing it
      - A concise description (1-2 sentences)
      - The category (CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE)
      - Specific benefits with numbers when possible (e.g., "$100k in cloud credits, mentorship")
      - The direct application URL
      - Application deadline in YYYY-MM-DD format if available, otherwise null
      
      Return the results as a JSON array with the following structure:
      [
        {
          "name": "Program Name",
          "provider": "Provider Name",
          "description": "Brief description of the program",
          "category": "One of: CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE",
          "benefits": "Key benefits of the program",
          "applicationUrl": "URL to apply",
          "deadline": "2023-12-31" or null
        }
      ]
      
      Return at most 5 highly relevant results. Only return the JSON array, no other text.
      If you can't find specific information about a field, make your best estimate but ensure the data is useful.
    `

    const { text } = await generateText({
      model: openai("gpt-4o", {
        apiKey,
        organization: organizationId,
        tools: ["browsing"],
      }),
      prompt,
      maxTokens: 3000,
    })

    // Extract JSON from the response
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      console.error("Failed to extract JSON from response:", text)
      return []
    }

    try {
      const results = JSON.parse(jsonMatch[0]) as StartupProgram[]

      // Validate the results
      const validatedResults = results.filter((program) => {
        return (
          program.name &&
          program.provider &&
          program.category &&
          ["CLOUD_CREDITS", "ACCELERATOR", "INCUBATOR", "GRANT", "VENTURE"].includes(program.category)
        )
      })

      return validatedResults
    } catch (parseError) {
      console.error("Error parsing JSON from AI response:", parseError)
      return []
    }
  } catch (error) {
    console.error("Error searching for startup programs:", error)
    return []
  }
}
