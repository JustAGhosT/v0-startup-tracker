"use server"

import { getOpenAIConfig, getDeepInfraConfig } from "@/lib/env"
import type { SearchOptions } from "@/lib/search-providers/types"
import type { StartupProgram } from "@/lib/types"

// OpenAI search implementation
async function searchWithOpenAI(options: SearchOptions): Promise<StartupProgram[]> {
  const { apiKey, organizationId } = getOpenAIConfig()

  if (!apiKey) {
    throw new Error("OpenAI API key is not configured. Please set the OPENAI_API_KEY environment variable.")
  }

  // Build filter conditions for the prompt
  let filterConditions = ""
  if (options.filters) {
    if (options.filters.category && options.filters.category.length > 0) {
      filterConditions += `
- Only include programs in these categories: ${options.filters.category.join(", ")}`
    }

    if (options.filters.deadline) {
      switch (options.filters.deadline) {
        case "upcoming":
          filterConditions += `
- Only include programs with upcoming deadlines (in the future)`
          break
        case "past":
          filterConditions += `
- Only include programs with past deadlines`
          break
        case "none":
          filterConditions += `
- Only include programs with no deadlines`
          break
      }
    }

    if (options.filters.fundingMin !== undefined) {
      filterConditions += `
- Only include programs with funding of at least $${options.filters.fundingMin}`
    }

    if (options.filters.fundingMax !== undefined) {
      filterConditions += `
- Only include programs with funding not exceeding $${options.filters.fundingMax}`
    }
  }

  const prompt = `
    You are a specialized search assistant for startup founders looking for funding, accelerator programs, and resources.
    
    I need you to search the web for current startup programs, accelerators, grants, and resources that match the following query: "${options.query}"
    
    Please focus on:
    1. Programs that are currently active and accepting applications
    2. Specific details about eligibility requirements and application process
    3. Application deadlines with exact dates when available
    4. Concrete benefits with specific numbers (e.g., exact funding amounts, services, mentorship duration)
    5. Verified application links from official program websites
    ${filterConditions}
    
    For each program, provide:
    - The official name of the program (be precise and use the exact name)
    - The organization providing it (the parent company or organization)
    - A concise description (1-2 sentences focusing on what makes this program unique)
    - The category (MUST be one of: CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE)
    - Specific benefits with numbers when possible (e.g., "$100k in cloud credits, 12 weeks of mentorship")
    - The direct application URL (must be the official application page, not a general website)
    - Application deadline in YYYY-MM-DD format if available, otherwise null
    - Estimated funding amount in USD if applicable (just the number, no currency symbol), otherwise null
    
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
    Double-check that all categories are valid and match one of the specified options exactly.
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
}

// Deep Infra search implementation
async function searchWithDeepInfra(options: SearchOptions): Promise<StartupProgram[]> {
  const { apiKey } = getDeepInfraConfig()

  if (!apiKey) {
    throw new Error("Deep Infra API key is not configured. Please set the DEEPINFRA_API_KEY environment variable.")
  }

  // Build filter conditions for the prompt
  let filterConditions = ""
  if (options.filters) {
    if (options.filters.category && options.filters.category.length > 0) {
      filterConditions += `
- Only include programs in these categories: ${options.filters.category.join(", ")}`
    }

    if (options.filters.deadline) {
      switch (options.filters.deadline) {
        case "upcoming":
          filterConditions += `
- Only include programs with upcoming deadlines (in the future)`
          break
        case "past":
          filterConditions += `
- Only include programs with past deadlines`
          break
        case "none":
          filterConditions += `
- Only include programs with no deadlines`
          break
      }
    }

    if (options.filters.fundingMin !== undefined) {
      filterConditions += `
- Only include programs with funding of at least $${options.filters.fundingMin}`
    }

    if (options.filters.fundingMax !== undefined) {
      filterConditions += `
- Only include programs with funding not exceeding $${options.filters.fundingMax}`
    }
  }

  const prompt = `
    You are a specialized search assistant for startup founders looking for funding, accelerator programs, and resources.
    
    I need you to find current startup programs, accelerators, grants, and resources that match the following query: "${options.query}"
    
    Please focus on:
    1. Programs that are currently active and accepting applications
    2. Specific details about eligibility requirements and application process
    3. Application deadlines with exact dates when available
    4. Concrete benefits with specific numbers (e.g., exact funding amounts, services, mentorship duration)
    5. Verified application links from official program websites
    ${filterConditions}
    
    For each program, provide:
    - The official name of the program (be precise and use the exact name)
    - The organization providing it (the parent company or organization)
    - A concise description (1-2 sentences focusing on what makes this program unique)
    - The category (MUST be one of: CLOUD_CREDITS, ACCELERATOR, INCUBATOR, GRANT, VENTURE)
    - Specific benefits with numbers when possible (e.g., "$100k in cloud credits, 12 weeks of mentorship")
    - The direct application URL (must be the official application page, not a general website)
    - Application deadline in YYYY-MM-DD format if available, otherwise null
    - Estimated funding amount in USD if applicable (just the number, no currency symbol), otherwise null
    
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
    Double-check that all categories are valid and match one of the specified options exactly.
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
          ["CLOUD_CREDITS", "ACCELERATOR", "INCUBATOR", "GRANT", "VENTURE"].includes(program.category)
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
}

// Main search action that delegates to the appropriate provider
export async function searchPrograms(providerId: string, options: SearchOptions): Promise<StartupProgram[]> {
  try {
    switch (providerId) {
      case "openai":
        return await searchWithOpenAI(options)
      case "deepinfra":
        return await searchWithDeepInfra(options)
      default:
        throw new Error(`Unknown provider: ${providerId}`)
    }
  } catch (error) {
    console.error(`Error searching with provider ${providerId}:`, error)
    throw error
  }
}

// Check if a provider is configured
export async function checkProviderConfiguration(providerId: string): Promise<boolean> {
  try {
    switch (providerId) {
      case "openai":
        const { apiKey: openaiKey } = getOpenAIConfig()
        return !!openaiKey
      case "deepinfra":
        const { apiKey: deepInfraKey } = getDeepInfraConfig()
        return !!deepInfraKey
      default:
        return false
    }
  } catch (error) {
    console.error(`Error checking provider configuration for ${providerId}:`, error)
    return false
  }
}
