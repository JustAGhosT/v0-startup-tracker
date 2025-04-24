# Enhanced Search Functionality

This document provides an overview of the enhanced search functionality in the Startup Program Tracker application.

## Features

### Multiple Search Providers

The application now supports multiple AI providers for searching startup programs:

- **OpenAI**: Uses GPT-4o with web browsing capabilities for comprehensive search results
- **Deep Infra**: Uses Llama-3-70b for an alternative search experience

### Search Result Caching

Search results are now cached locally to improve performance and reduce API calls:

- Results are stored in the browser's localStorage
- Cache expires after 24 hours
- Cached results are identified with a "Using cached results" notification

### Search History

The application now tracks and displays your search history:

- View your recent searches in the History tab
- Click on any previous search to run it again
- History includes the query, provider used, and number of results
- Clear your search history with a single click

### Advanced Filtering

Enhanced filtering options allow for more targeted searches:

- **Categories**: Filter by program type (Cloud Credits, Accelerator, Incubator, etc.)
- **Deadlines**: Filter by upcoming, past, or no deadlines
- **Funding**: Filter by funding amount range

## How to Use

1. **Basic Search**:
   - Enter your search query in the search box
   - Select your team
   - Click "Search"

2. **Advanced Filtering**:
   - Click "Advanced Filters" to expand the filtering options
   - Select your desired filters
   - Click "Search" to apply filters to your query

3. **Switching Providers**:
   - Go to the "Providers" tab
   - Select your preferred search provider
   - Return to the "Search" tab to perform searches with the selected provider

4. **Using Search History**:
   - Go to the "History" tab to view your previous searches
   - Click on any search to run it again with the same parameters

## Configuration

To use the search functionality, you need to configure the API keys for the providers:

### OpenAI

Set the following environment variables:
- `OPENAI_API_KEY` (server-side only)
- `OPENAI_ORGANIZATION_ID` (optional, server-side only)

### Deep Infra

Set the following environment variable:
- `DEEPINFRA_API_KEY` (server-side only)

## Security

All API keys are kept secure on the server side. The application uses server actions to perform searches, ensuring that sensitive credentials are never exposed to the client.

## Implementation Details

The search functionality is implemented using the following components:

- **Search Providers**: Abstract interface for different AI providers
- **Server Actions**: Secure server-side functions for performing searches
- **Search Cache**: Local storage-based caching system
- **Search History**: Tracking and displaying previous searches
- **Advanced Filters**: UI components for filtering search results

The implementation follows a modular design that makes it easy to add new search providers in the future.
