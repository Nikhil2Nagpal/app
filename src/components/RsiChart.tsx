"use client";

import { Area, AreaChart, CartesianGrid, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { CombinedData } from "@/types";

interface RsiChartProps {
  data: CombinedData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              RSI
            </span>
            <span className="font-bold text-muted-foreground">
              {payload[0].value.toFixed(2)}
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

export default function RsiChart({ data }: RsiChartProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data}>
         <defs>
            <linearGradient id="colorRsi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.7}/>
                <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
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
        <YAxis domain={[0, 100]} tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" />
        <Tooltip content={<CustomTooltip />} />
        
        <ReferenceLine y={70} stroke="hsl(var(--destructive))" strokeDasharray="3 3" strokeOpacity={0.5} />
        <ReferenceLine y={30} stroke="#16a34a" strokeDasharray="3 3" strokeOpacity={0.5} />
        
        <ReferenceArea y1={70} y2={100} fill="hsl(var(--destructive))" fillOpacity={0.1} />
        <ReferenceArea y1={0} y2={30} fill="#16a34a" fillOpacity={0.1} />

        <Area type="monotone" dataKey="rsi" stroke="hsl(var(--accent))" strokeWidth={2} fillOpacity={1} fill="url(#colorRsi)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
