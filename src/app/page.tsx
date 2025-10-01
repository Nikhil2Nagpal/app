"use client";

import { useState, useEffect } from "react";
import type { CombinedData, TokenData } from "@/types";
import TokenSelector from "@/components/TokenSelector";
import CurrentStats from "@/components/CurrentStats";
import PriceChart from "@/components/PriceChart";
import RsiChart from "@/components/RsiChart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart as LineChartIcon } from "lucide-react";

const MOCK_TOKENS = [
  "EKpQGSJtjMFqKZgUyy2Rv6wPzzM2R2L2SAcS4x3d21aB",
  "7i5KKsX2pAq1GXx5JjK5wV1Y1K3C4Qc1zF3y2X4wB5jA",
  "DezXAZ8z7PnrnRJjz3wXAqAvNsYQdYQvj6t3i4uF3hX7",
  "JUPyiSoor1sB9vqc2hJ4p2iX3c5wV1p4a1m2g3H4j5kL",
  "SOL1111111111111111111111111111111111111111",
];

const MAX_HISTORY = 50;

export default function Home() {
  const [selectedToken, setSelectedToken] = useState<string>(MOCK_TOKENS[0]);
  const [data, setData] = useState<Record<string, TokenData>>({});
  const [isLoading, setIsLoading] = useState(true);

  // Effect to initialize data structure
  useEffect(() => {
    const initialData: Record<string, TokenData> = {};
    MOCK_TOKENS.forEach(token => {
      initialData[token] = { history: [], latest: null };
    });
    setData(initialData);
  }, []);

  // Effect for Server-Sent Events (SSE)
  useEffect(() => {
    // Ensure this effect runs only on the client
    if (typeof window === "undefined") {
      return;
    }

    const streamUrl = "/api/stream";
    const eventSource = new EventSource(streamUrl);

    eventSource.onopen = () => {
      console.log("EventSource connection opened.");
    };

    eventSource.onmessage = (event) => {
      try {
        const parsedData: CombinedData = JSON.parse(event.data);
        
        setData((prevData) => {
          const tokenHistory = prevData[parsedData.token_address]?.history || [];
          const newHistory = [...tokenHistory, parsedData].slice(-MAX_HISTORY);
          
          return {
            ...prevData,
            [parsedData.token_address]: {
              history: newHistory,
              latest: parsedData,
            },
          };
        });

        if (isLoading) {
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Failed to parse SSE data:", error);
      }
    };

    eventSource.onerror = (err) => {
      console.error("EventSource failed:", err);
      // It's often best not to close the connection here,
      // as EventSource will attempt to reconnect automatically.
    };

    // Cleanup function to close the connection when the component unmounts
    return () => {
      eventSource.close();
    };
  }, [isLoading]); // Dependency array is now correct

  const currentTokenData = data[selectedToken];

  return (
    <div className="flex h-screen flex-col">
      <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
        <div className="flex items-center gap-3">
            <LineChartIcon className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold tracking-tight text-primary">
            Solana Pulse
            </h1>
        </div>
        <div className="w-full max-w-xs">
            <TokenSelector
                tokens={MOCK_TOKENS}
                selectedToken={selectedToken}
                onTokenChange={setSelectedToken}
            />
        </div>
      </header>
      <main className="flex-1 space-y-6 overflow-auto p-4 md:p-6">
        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>Price (SOL)</CardTitle>
                  <CardDescription>Last {MAX_HISTORY} trades for the selected token.</CardDescription>
                </CardHeader>
                <CardContent className="pl-2 pr-4">
                  <PriceChart data={currentTokenData?.history || []} />
                </CardContent>
              </Card>
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>14-Period RSI</CardTitle>
                  <CardDescription>
                    Relative Strength Index measures momentum. &lt;30 is oversold, &gt;70 is overbought.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pl-2 pr-4">
                  <RsiChart data={currentTokenData?.history || []} />
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <CurrentStats latestData={currentTokenData?.latest} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const DashboardSkeleton = () => (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-md">
                <CardHeader>
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-[300px] w-full" />
                </CardContent>
            </Card>
            <Card className="shadow-md">
                <CardHeader>
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-[250px] w-full" />
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
             <Card className="shadow-md">
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
            <Card className="shadow-md">
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        </div>
    </div>
);
