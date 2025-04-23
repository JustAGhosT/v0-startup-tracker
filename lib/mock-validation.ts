/**
 * Validates a user profile object
 */
export function validateUserProfile(data: any): string | null {
  if (!data) return "User profile data is required"
  if (typeof data !== "object") return "User profile must be an object"
  if (!data.id) return "User profile must have an id"
  if (!data.email) return "User profile must have an email"

  return null
}

/**
 * Validates a team object
 */
export function validateTeam(data: any): string | null {
  if (!data) return "Team data is required"
  if (typeof data !== "object") return "Team must be an object"
  if (!data.id) return "Team must have an id"
  if (!data.name) return "Team must have a name"

  return null
}

/**
 * Validates an array of teams
 */
export function validateTeams(data: any): string | null {
  if (!Array.isArray(data)) return "Teams must be an array"

  for (let i = 0; i < data.length; i++) {
    const error = validateTeam(data[i])
    if (error) return `Team at index ${i}: ${error}`
  }

  return null
}

/**
 * Validates a program object
 */
export function validateProgram(data: any): string | null {
  if (!data) return "Program data is required"
  if (typeof data !== "object") return "Program must be an object"
  if (!data.id) return "Program must have an id"
  if (!data.name) return "Program must have a name"
  if (!data.provider) return "Program must have a provider"
  if (!data.category) return "Program must have a category"
  if (!data.status) return "Program must have a status"

  const validCategories = ["CLOUD_CREDITS", "ACCELERATOR", "INCUBATOR", "GRANT", "VENTURE"]
  if (!validCategories.includes(data.category)) {
    return `Program category must be one of: ${validCategories.join(", ")}`
  }

  const validStatuses = ["NOT_STARTED", "IN_PROGRESS", "SUBMITTED", "ACCEPTED", "REJECTED"]
  if (!validStatuses.includes(data.status)) {
    return `Program status must be one of: ${validStatuses.join(", ")}`
  }

  return null
}

/**
 * Validates an array of programs
 */
export function validatePrograms(data: any): string | null {
  if (!Array.isArray(data)) return "Programs must be an array"

  for (let i = 0; i < data.length; i++) {
    const error = validateProgram(data[i])
    if (error) return `Program at index ${i}: ${error}`
  }

  return null
}

/**
 * Validates a notification object
 */
export function validateNotification(data: any): string | null {
  if (!data) return "Notification data is required"
  if (typeof data !== "object") return "Notification must be an object"
  if (!data.id) return "Notification must have an id"
  if (!data.action) return "Notification must have an action"
  if (!data.created_at) return "Notification must have a created_at timestamp"

  return null
}

/**
 * Validates an array of notifications
 */
export function validateNotifications(data: any): string | null {
  if (!Array.isArray(data)) return "Notifications must be an array"

  for (let i = 0; i < data.length; i++) {
    const error = validateNotification(data[i])
    if (error) return `Notification at index ${i}: ${error}`
  }

  return null
}

/**
 * Validates mock data based on entity type
 */
export function validateMockData(entityType: string, data: any): string | null {
  if (entityType === "userProfile") {
    return validateUserProfile(data)
  } else if (entityType === "teams") {
    return validateTeams(data)
  } else if (entityType === "teamMembers") {
    // Team members validation could be added here
    return null
  } else if (entityType.startsWith("programs-")) {
    return validatePrograms(data)
  } else if (entityType === "notifications") {
    return validateNotifications(data)
  }

  // For unknown entity types, just check if it's valid JSON
  try {
    if (typeof data === "string") {
      JSON.parse(data)
    }
    return null
  } catch (error: any) {
    return error.message
  }
}
