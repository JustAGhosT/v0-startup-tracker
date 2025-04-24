// Environment variables helper - SERVER SIDE ONLY
// This file should only be imported in server components or server actions

export const getOpenAIConfig = () => {
  return {
    apiKey: process.env.OPENAI_API_KEY,
    organizationId: process.env.OPENAI_ORGANIZATION_ID,
  }
}

export const getDeepInfraConfig = () => {
  return {
    apiKey: process.env.DEEPINFRA_API_KEY,
  }
}
