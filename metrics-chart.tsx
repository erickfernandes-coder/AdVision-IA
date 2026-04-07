"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { date: "01 Mar", receita: 4200, conversoes: 120 },
  { date: "05 Mar", receita: 5800, conversoes: 180 },
  { date: "10 Mar", receita: 6400, conversoes: 210 },
  { date: "15 Mar", receita: 8200, conversoes: 280 },
  { date: "20 Mar", receita: 7600, conversoes: 250 },
  { date: "25 Mar", receita: 9800, conversoes: 320 },
  { date: "30 Mar", receita: 12400, conversoes: 420 },
]

const chartConfig = {
  receita: {
    label: "Receita",
    color: "var(--chart-1)",
  },
  conversoes: {
    label: "Conversões",
    color: "var(--chart-2)",
  },
}

export function MetricsChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorConversoes" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={(value) => `R$${value / 1000}k`}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            type="monotone"
            dataKey="receita"
            stroke="var(--chart-1)"
            strokeWidth={2}
            fill="url(#colorReceita)"
          />
          <Area
            type="monotone"
            dataKey="conversoes"
            stroke="var(--chart-2)"
            strokeWidth={2}
            fill="url(#colorConversoes)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
