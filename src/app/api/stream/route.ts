// /app/api/stream/route.ts

// This is a mock SSE endpoint that simulates data streaming from Redpanda.
// In a production environment, this would be replaced by a service that consumes
// from the 'rsi-data' topic and pushes messages to the client.

export const dynamic = 'force-dynamic';

const MOCK_TOKENS = [
  "EKpQGSJtjMFqKZgUyy2Rv6wPzzM2R2L2SAcS4x3d21aB",
  "7i5KKsX2pAq1GXx5JjK5wV1Y1K3C4Qc1zF3y2X4wB5jA",
  "DezXAZ8z7PnrnRJjz3wXAqAvNsYQdYQvj6t3i4uF3hX7",
  "JUPyiSoor1sB9vqc2hJ4p2iX3c5wV1p4a1m2g3H4j5kL",
  "SOL1111111111111111111111111111111111111111",
];

// Initialize mock data state
const tokenStates = MOCK_TOKENS.reduce((acc, token) => {
    acc[token] = {
        price_in_sol: Math.random() * 0.1 + 0.001,
        rsi: 30 + Math.random() * 40, // Start in a neutral zone
    };
    return acc;
}, {} as Record<string, { price_in_sol: number; rsi: number }>);


export async function GET(req: Request) {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();

      const intervalId = setInterval(() => {
        // Stop if the client has disconnected
        if (req.signal.aborted) {
          clearInterval(intervalId);
          try {
            controller.close();
          } catch (e) {
            // Ignore errors from trying to close an already closed controller
          }
          return;
        }

        // Update data for a random token to make it more realistic
        const randomTokenIndex = Math.floor(Math.random() * MOCK_TOKENS.length);
        const token_address = MOCK_TOKENS[randomTokenIndex];
        
        let { price_in_sol, rsi } = tokenStates[token_address];

        // Simulate price change (random walk)
        const priceChange = (Math.random() - 0.5) * 0.0005;
        price_in_sol = Math.max(0.00001, price_in_sol + priceChange);

        // Simulate RSI change based on price change
        let rsiChange = (priceChange * 10000) + (Math.random() - 0.5) * 2;
        rsi = Math.max(0, Math.min(100, rsi + rsiChange));

        tokenStates[token_address] = { price_in_sol, rsi };
        
        const data = {
          token_address,
          price_in_sol,
          rsi,
          timestamp: Date.now(),
        };

        const message = `data: ${JSON.stringify(data)}\n\n`;
        try {
            controller.enqueue(encoder.encode(message));
        } catch (e) {
            // Stop if the controller is already closed
            clearInterval(intervalId);
        }
      }, 1000); // Send data every second
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
