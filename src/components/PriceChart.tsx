"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { CombinedData } from "@/types";

interface PriceChartProps {
  data: CombinedData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Price
            </span>
            <span className="font-bold text-muted-foreground">
              {payload[0].value.toFixed(6)} SOL
            </span>
          </div>
           <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Time
            </span>
            <span className="font-bold">
              {new Date(label).toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};


export default function PriceChart({ data }: PriceChartProps) {
  const getDomain = (data: CombinedData[]) => {
    if (!data || data.length === 0) {
      return [0, 0];
    }
    const prices = data.map(d => d.price_in_sol);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return [min * 0.99, max * 1.01];
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
            </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
        <XAxis
          dataKey="timestamp"
          tickFormatter={(time) => new Date(time).toLocaleTimeString()}
          tickLine={false}
          axisLine={false}
          fontSize={12}
          stroke="hsl(var(--muted-foreground))"
        />
        <YAxis 
          domain={getDomain(data)} 
          tickFormatter={(price) => price.toFixed(4)}
          tickLine={false}
          axisLine={false}
          fontSize={12}
          stroke="hsl(var(--muted-foreground))"
          allowDataOverflow={true}
          width={80}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="price_in_sol"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          fillOpacity={1} 
          fill="url(#colorPrice)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
