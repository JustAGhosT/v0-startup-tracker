import { checkProviderConfiguration } from "@/lib/actions/search-actions"
import { getDeepInfraConfig } from "@/lib/env"
import type { SearchProvider, SearchOptions } from "./types"
import type { StartupProgram } from "@/lib/types"

export const deepInfraProvider: SearchProvider = {
  id: "deepinfra",
  name: "Deep Infra",
  description: "Search using Deep Infra's AI models",
  icon: "/icons/deepinfra-logo.png",

  isConfigured: async () => {
    return await checkProviderConfiguration("deepinfra")
  },

  search: async (options: SearchOptions): Promise<StartupProgram[]> => {
    const { apiKey } = getDeepInfraConfig()

    if (!apiKey) {
      throw new Error("Deep Infra API key is not configured. Please set the DEEPINFRA_API_KEY environment variable.")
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
      I need you to find current startup programs, accelerators, grants, and resources that match the following query: "${options.query}"
      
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
    `

    try {
      const response = await fetch("https://api.deepinfra.com/v1/openai/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "meta-llama/Llama-3-70b-chat-hf",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 2000,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(`Deep Infra API error: ${errorData.error?.message || response.statusText}`)
      }

      const data = await response.json()
      const text = data.choices[0]?.message?.content || ""

      // Extract JSON from the response
      const jsonMatch = text.match(/\[[\s\S]*\]/)
      if (!jsonMatch) {
        console.error("Failed to extract JSON from Deep Infra response:", text)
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
            ["CLOUD_CREDITS", "ACCELERATOR", "INCUBATOR", "GRANT, VENTURE"].includes(program.category)
          )
        })

        return validatedResults
      } catch (parseError) {
        console.error("Error parsing JSON from Deep Infra response:", parseError)
        return []
      }
    } catch (error) {
      console.error("Error searching with Deep Infra:", error)
      throw error
    }
  },
}
