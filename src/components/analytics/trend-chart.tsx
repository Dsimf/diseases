"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { week: "Week 1", reports: 45 },
  { week: "Week 2", reports: 67 },
  { week: "Week 3", reports: 89 },
  { week: "Week 4", reports: 123 },
]

const chartConfig = {
  reports: {
    label: "Reports",
    color: "hsl(var(--primary))",
  },
}

export function TrendChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
          top: 12
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="week"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 6)}
        />
        <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <Line
          dataKey="reports"
          type="natural"
          stroke="var(--color-reports)"
          strokeWidth={2}
          dot={true}
        />
      </LineChart>
    </ChartContainer>
  )
}
