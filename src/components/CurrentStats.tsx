"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CombinedData } from "@/types";
import { DollarSign, Activity, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useEffect, useState } from "react";

interface CurrentStatsProps {
  latestData: CombinedData | null;
}

export default function CurrentStats({ latestData }: CurrentStatsProps) {
  const [previousData, setPreviousData] = useState<CombinedData | null>(null);

  useEffect(() => {
    if (latestData) {
      setPreviousData(latestData);
    }
  }, [latestData]);

  const priceChange = latestData && previousData ? latestData.price_in_sol - previousData.price_in_sol : 0;
  const rsiChange = latestData && previousData ? latestData.rsi - previousData.rsi : 0;

  const PriceIndicator = () => {
    if (priceChange > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (priceChange < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  const RsiIndicator = () => {
    if (rsiChange > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (rsiChange < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };
  
  const getRsiColor = (rsi: number) => {
    if (rsi > 70) return "text-red-500";
    if (rsi < 30) return "text-green-500";
    return "text-foreground";
  };
  
  return (
    <div className="space-y-6">
      <Card className="shadow-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Price</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {latestData ? `${latestData.price_in_sol.toFixed(6)} SOL` : "..."}
          </div>
          <div className="flex items-center text-xs text-muted-foreground">
             {latestData && <PriceIndicator />}
            <span className="ml-1">
             {latestData ? `${priceChange.toFixed(6)} change` : "Waiting for data..."}
            </span>
          </div>
        </CardContent>
      </Card>
      <Card className="shadow-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current RSI</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${latestData ? getRsiColor(latestData.rsi) : ''}`}>
            {latestData ? latestData.rsi.toFixed(2) : "..."}
          </div>
           <div className="flex items-center text-xs text-muted-foreground">
             {latestData && <RsiIndicator />}
            <span className="ml-1">
              {latestData ? `${rsiChange.toFixed(2)} change` : "Waiting for data..."}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
