# Mock Data System

This document provides instructions on how to use the mock data functionality in the Startup Program Tracker application.

## Overview

The mock data system allows developers to toggle between using mock data stored in local storage and making authenticated database calls. This is useful for:

- Development without a database connection
- Testing UI components with consistent data
- Demonstrating the application without a backend
- Developing offline

## How to Use

### Toggle Mock Data Mode

1. In development mode, you'll see a database icon in the bottom right corner of the screen.
2. Click this icon to toggle between mock data mode (colored icon) and real data mode (outline icon).
3. Click the settings icon (small gear) to access additional configuration options.
4. Click the file icon to open the mock data editor.

### Configuration Options

In the settings dialog, you can configure:

- **Use Mock Data**: Toggle between mock and real data sources
- **Persist to Local Storage**: Save mock data between browser sessions
- **Simulated Network Delay**: Add artificial delay to mock data retrieval to simulate real network conditions

### Managing Mock Data

The settings dialog also provides buttons to:

- **Initialize Mock Data**: Seed the local storage with default mock data
- **Reset Mock Data**: Clear existing mock data and re-seed with defaults
- **Clear All Mock Data**: Remove all mock data from local storage

## Mock Data Editor

The mock data editor provides a user-friendly interface for viewing and editing mock data:

1. **Select Entity**: Choose which mock data entity to view and edit
2. **Edit Data**: Modify the JSON data directly in the editor
3. **Save Changes**: Save your changes to local storage
4. **Add/Delete Entities**: Create new mock data entities or delete existing ones

### Export and Import

The mock data editor also allows you to export and import mock data:

#### Exporting Mock Data

- **Export Selected**: Export the currently selected mock data entity to a JSON file
- **Export All**: Export all mock data entities to a single JSON file

#### Importing Mock Data

1. Click the "Import" button and select a JSON file
2. Configure import options:
   - Choose whether to replace all existing mock data
   - Select which entities to import
3. Click "Import" to complete the process

Exported files can be shared with other developers or saved as backups of your mock data configurations.

## Modifying Mock Data

Mock data is stored in local storage and can be modified in several ways:

1. **Through the Application**: Any changes made through the UI (creating, updating, deleting programs, etc.) will update the mock data in local storage when mock mode is enabled.

2. **Through the Mock Data Editor**: Use the built-in editor to view and modify mock data directly.

3. **Browser DevTools**: You can view and modify the mock data directly in the browser's DevTools:
  - Open DevTools (F12 or Right-click > Inspect)
  - Go to the "Application" tab
  - Select "Local Storage" in the left sidebar
  - Look for keys starting with `startup-tracker:mock-data`

4. **Programmatically**: You can use the functions in `lib/mock-data.ts` and `lib/mock-config.ts` to programmatically manage mock data:

\`\`\`typescript
import { storeMockData, retrieveMockData } from "@/lib/mock-config"
import { getMockPrograms } from "@/lib/mock-data"

// Get mock programs
const programs = await getMockPrograms("team-1")

// Modify programs
programs[0].name = "Modified Program Name"

// Save back to local storage
storeMockData("programs-team-1", programs)
\`\`\`

## Implementation Details

The mock data system consists of several key components:

1. **mock-config.ts**: Manages configuration settings and provides functions for storing/retrieving mock data from local storage.

2. **mock-data.ts**: Provides functions to generate and access mock data for different entity types.

3. **data-service.ts**: A unified data access layer that automatically uses either mock data or real database calls based on the current configuration.

4. **MockDataToggle**: A UI component for toggling between mock and real data modes and configuring mock data settings.

5. **MockDataEditor**: A UI component for viewing, editing, exporting, and importing mock data.

## Best Practices

- Always use the `data-service.ts` functions to access data, rather than directly calling Supabase or mock data functions.
- When adding new entity types, add corresponding mock data generation functions in `mock-data.ts`.
- Use the `isMockMode()` function to check if mock mode is enabled when needed.
- Export your mock data regularly to avoid losing your work if local storage is cleared.
- Share exported mock data files with your team to ensure consistent testing environments.
- Remember to test your application with both mock data and real data before deploying.
