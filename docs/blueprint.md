# **App Name**: Solana Pulse

## Core Features:

- Real-Time Trade Data Ingestion: Ingest trade data from a CSV file, convert it to JSON, and publish it to the 'trade-data' Redpanda topic.
- RSI Calculation: Consume trade data from the 'trade-data' Redpanda topic, calculate the 14-period RSI for the top 5 most active tokens using price history and standard formulas, and publish the results to the 'rsi-data' Redpanda topic.
- Data Streaming via SSE: Implement a server-sent events (SSE) endpoint in Next.js to stream real-time RSI data from the 'rsi-data' Redpanda topic to the frontend.
- Token Selection: Allow users to select one of the top 5 active tokens from a dropdown menu to view its trading analytics.
- Price Chart Visualization: Display a line chart showing the last 50 prices for the selected token. Mock data can be used if real-time data is unavailable.
- RSI Chart Visualization: Display a line chart visualizing the RSI for the selected token, including horizontal reference lines at 30 and 70 with color-coded indicators (green when below 30, red when above 70).
- Current Stats Display: Display the live price and RSI values for the selected token with color indicators for the RSI.

## Style Guidelines:

- Primary color: Saturated blue (#4285F4) evoking trust, stability, and clarity, suitable for financial data.
- Background color: Light, desaturated blue (#E3F2FD) providing a clean, professional backdrop that doesn't distract from the data.
- Accent color: Vibrant orange (#FF5722), used to highlight key data points and interactive elements.
- Body and headline font: 'Inter', a sans-serif font with a modern and neutral appearance, used for both headlines and body text for readability and consistency.
- Use minimalist icons to represent different data points and functionalities.
- Card-based layout with clear spacing to organize the dashboard and present data in an easily digestible format.
- Subtle transitions and animations when data updates to provide visual feedback without being distracting.