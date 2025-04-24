import { getOpenAIConfig } from "@/lib/env"
import type { SearchProvider, SearchOptions } from "@/lib/search-providers/types"
import type { StartupProgram } from "@/lib/types"
import { checkProviderConfiguration } from "@/lib/actions/search-actions"

export const openaiProvider: SearchProvider = {
  id: "openai",
  name: "OpenAI",
  description: "Search using OpenAI's GPT-4o with web browsing capabilities",
  icon: "/icons/openai-logo.png",

  isConfigured: async () => {
    return await checkProviderConfiguration("openai")
  },

  search: async (options: SearchOptions): Promise<StartupProgram[]> => {
    const { apiKey, organizationId } = getOpenAIConfig()

    if (!apiKey) {
      throw new Error("OpenAI API key is not configured. Please set the OPENAI_API_KEY environment variable.")
    }

    // Build filter conditions for the prompt
    let filterConditions = ""
    if (options.filters) {
      if (options.filters.category && options.filters.category.length > 0) {
        filterConditions += `\n- Only include programs in these categories: ${options.filters.category.join(", ")}`
      }

      if (options.filters.deadline) {
        switch (options.filters.deadline) {
          case "upcoming":
            filterConditions += "\n- Only include programs with upcoming deadlines (in the future)"
            break
          case "past":
            filterConditions += "\n- Only include programs with past deadlines"
            break
          case "none":
            filterConditions += "\n- Only include programs with no deadlines"
            break
        }
      }

      if (options.filters.fundingMin !== undefined) {
        filterConditions += `\n- Only include programs with funding of at least $${options.filters.fundingMin}`
      }

      if (options.filters.fundingMax !== undefined) {
        filterConditions += `\n- Only include programs with funding not exceeding $${options.filters.fundingMax}`
      }
    }

    const prompt = `
     I need you to search the web for current startup programs, accelerators, grants, and resources that match the following query: "${options.query}"
     
     Please focus on:
     1. Programs that are currently active and accepting applications
     2. Specific details about eligibility requirements
     3. Application deadlines if available
     4. Concrete benefits (funding amounts, services, mentorship)
     5. Verified application links
     ${filterConditions}
     
     For each program, provide:
     - The official name of the program
     - The organization providing it
     - A concise description (1-2 sentences)
     - The category (CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE)
     - Specific benefits with numbers when possible (e.g., "$100k in cloud credits, mentorship")
     - The direct application URL
     - Application deadline in YYYY-MM-DD format if available, otherwise null
     - Estimated funding amount in USD if applicable, otherwise null
     
     Return the results as a JSON array with the following structure:
     [
       {
         "name": "Program Name",
         "provider": "Provider Name",
         "description": "Brief description of the program",
         "category": "One of: CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE",
         "benefits": "Key benefits of the program",
         "applicationUrl": "URL to apply",
         "deadline": "2023-12-31" or null,
         "estimatedFunding": 100000 or null
       }
     ]
     
     Return at most 5 highly relevant results. Only return the JSON array, no other text.
     If you can't find specific information about a field, make your best estimate but ensure the data is useful.
   `

    try {
      // Import the AI SDK dynamically to ensure it's only used on the server
      const { generateText } = await import("ai")
      const { openai } = await import("@ai-sdk/openai")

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
      console.error("Error searching with OpenAI:", error)
      throw error
    }
  },
}
