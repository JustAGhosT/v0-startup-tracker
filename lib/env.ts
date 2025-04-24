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

// Add this function to get Google OAuth config
export const getGoogleOAuthConfig = () => {
  return {
    clientId:
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
      "366475343949-vovpt7nibsmrkr3m9un4dudse6mu0ktt.apps.googleusercontent.com",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  }
}
