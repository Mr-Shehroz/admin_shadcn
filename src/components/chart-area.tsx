// components/SalesTrendChart.tsx
"use client"

import { ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"

// Custom tooltip content
function CustomTooltip({ active, payload }: any) {
  if (!active || !payload || payload.length === 0) return null

  const data = payload[0]
  const month = data.name
  const value = data.value

  return (
    <div className="bg-[#12151C] border border-[#20273C] rounded-lg p-3 text-white shadow-lg">
      <div className="text-sm font-medium">{month}</div>
      <div className="text-sm text-purple-400">sales: {value}</div>
    </div>
  )
}

// Chart data
const chartData = [
  { month: "Jan", sales: 400 },
  { month: "Feb", sales: 300 },
  { month: "Mar", sales: 600 },
  { month: "Apr", sales: 800 },
  { month: "May", sales: 500 },
  { month: "Jun", sales: 950 },
]

// Chart config for color
const chartConfig = {
  sales: {
    label: "Sales",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function SalesTrendChart() {
  return (
    <div className="bg-[#12151C] rounded-xl p-6 border border-[#20273C] shadow-sm max-w-[49%] w-full">
      <h2 className="text-2xl font-semibold text-[#edf2f7] mb-4">Sales Trend</h2>

      <ChartContainer config={chartConfig} className="w-full h-80">
        <LineChart data={chartData}>
          {/* Grid */}
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#20273C"
            vertical={false}
            horizontal={true}
          />

          {/* Axes */}
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tick={{ fill: "#94a3b8", fontSize: 16 }}
            interval={0}
          />
          <YAxis
            domain={[0, 1000]}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#94a3b8", fontSize: 16 }}
            tickFormatter={(value) => `${value}`}
          />

          {/* Tooltip */}
          <ChartTooltip content={<CustomTooltip />} cursor={{ strokeDasharray: "4 4" }} />

          {/* Line */}
          <Line
            dataKey="sales"
            type="monotone"
            strokeWidth={3}
            stroke="#6332BC"
            dot={{ r: 4, fill: "#6332BC", stroke: "#6332BC", strokeWidth: 2 }}
            activeDot={{ r: 6, fill: "#6332BC", stroke: "white", strokeWidth: 2 }}
          />
        </LineChart>
      </ChartContainer>
    </div>
  )
}