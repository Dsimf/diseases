"use client"

import { Pie, PieChart, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { symptom: "Fever", value: 35, fill: "var(--color-fever)" },
  { symptom: "Cough", value: 25, fill: "var(--color-cough)" },
  { symptom: "Fatigue", value: 20, fill: "var(--color-fatigue)" },
  { symptom: "Headache", value: 15, fill: "var(--color-headache)" },
  { symptom: "Other", value: 5, fill: "var(--color-other)" },
]

const chartConfig = {
  value: {
    label: "Value",
  },
  fever: {
    label: "Fever",
    color: "hsl(var(--chart-4))",
  },
  cough: {
    label: "Cough",
    color: "hsl(var(--chart-5))",
  },
  fatigue: {
    label: "Fatigue",
    color: "hsl(var(--chart-3))",
  },
  headache: {
    label: "Headache",
    color: "hsl(var(--chart-1))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--chart-2))",
  },
}

export function SymptomChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[250px]"
    >
      <PieChart>
        <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="symptom"
          innerRadius={60}
          strokeWidth={5}
        />
        <ChartLegend
            content={<ChartLegendContent nameKey="symptom" />}
            className="-translate-y-[2px] flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
        />
      </PieChart>
    </ChartContainer>
  )
}
