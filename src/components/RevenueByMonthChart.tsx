// components/RevenueByMonthChart.tsx
"use client"

import { ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

// Custom tooltip
import { TooltipProps } from "recharts";

function CustomTooltip({ active, payload }: TooltipProps<any, any>) {
    if (!active || !payload || payload.length === 0) return null

    const data = payload[0]
    const month = data.name
    const value = data.value

    return (
        <div className="bg-[#12151C] border border-[#20273C] rounded-lg p-3 text-white shadow-lg">
            <div className="text-sm font-medium">{month}</div>
            <div className="text-sm text-green-400">Revenue: ${value.toLocaleString()}</div>
        </div>
    )
}

// Chart data
const chartData = [
    { month: "Jan", revenue: 25000 },
    { month: "Feb", revenue: 18000 },
    { month: "Mar", revenue: 34000 },
    { month: "Apr", revenue: 47000 },
    { month: "May", revenue: 30000 },
    { month: "Jun", revenue: 55000 },
]

// Chart config
const chartConfig = {
    revenue: {
        label: "Revenue",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig

export function RevenueByMonthChart() {
    return (
        <div className="bg-[#12151C] rounded-xl p-6 border border-[#20273C] shadow-sm max-w-[49%] w-full">
            <h2 className="text-2xl font-semibold text-[#edf2f7] mb-4">Revenue by Month</h2>

            <ChartContainer config={chartConfig} className="w-full h-80">
                <BarChart data={chartData}>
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
                        domain={[0, 60000]}
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "#94a3b8", fontSize: 16 }}
                        tickFormatter={(value) => `${value / 1000}k`}
                    />

                    {/* Tooltip */}
                    <ChartTooltip content={<CustomTooltip />} cursor={{ strokeDasharray: "4 4" }} />

                    {/* Bars */}
                    <Bar
                        dataKey="revenue"
                        fill="#16A249"
                        radius={[4, 4, 0, 0]} // Top-left & top-right rounded
                        barSize={90}
                        isAnimationActive={true}
                        animationDuration={1000}
                    />
                </BarChart>
            </ChartContainer>
        </div>
    )
}