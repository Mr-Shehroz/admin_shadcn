// components/OrderTrendsChart.tsx
"use client"

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"

// Chart data
const chartData = [
    { day: "Mon", orders: 2500, baseline: 0 },
    { day: "Tue", orders: 2900, baseline: 0 },
    { day: "Wed", orders: 1800, baseline: 0 },
    { day: "Thu", orders: 3100, baseline: 0 },
    { day: "Fri", orders: 4200, baseline: 0 },
    { day: "Sat", orders: 4700, baseline: 0 },
    { day: "Sun", orders: 3500, baseline: 0 },
]

// Chart config
const chartConfig = {
    orders: {
        label: "Orders",
        color: "var(--chart-1)",
    },
    baseline: {
        label: "Baseline",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

export function OrderTrendsChart() {
    return (
        <div className="bg-[#12151C] rounded-xl p-6 border border-[#20273C] shadow-sm max-w-[65%] w-full pb-29">
            <h2 className="text-lg font-semibold text-white mb-4">Order Trends</h2>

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
                        dataKey="day"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        interval={0}
                    />
                    <YAxis
                        domain={[0, 6000]}
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        tickFormatter={(value) => `${value / 1000}k`}
                    />

                    {/* Tooltip */}
                    <ChartTooltip content={<ChartTooltipContent />} cursor={{ strokeDasharray: "4 4" }} />

                    {/* Lines */}
                    <Line
                        dataKey="orders"
                        type="monotone"
                        strokeWidth={3}
                        stroke="#158741"
                        dot={{ r: 4, fill: "#158741", stroke: "#158741", strokeWidth: 2 }}
                        activeDot={{ r: 6, fill: "#158741", stroke: "white", strokeWidth: 2 }}
                    />
                    <Line
                        dataKey="baseline"
                        type="linear"
                        strokeWidth={3}
                        stroke="#7C3BED"
                        dot={{ r: 4, fill: "#7C3BED", stroke: "#7C3BED", strokeWidth: 2 }}
                        activeDot={{ r: 6, fill: "#7C3BED", stroke: "white", strokeWidth: 2 }}
                    />
                </LineChart>
            </ChartContainer>
        </div>
    )
}