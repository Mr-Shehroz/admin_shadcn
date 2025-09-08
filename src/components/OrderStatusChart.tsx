// components/OrderStatusChart.tsx
"use client"

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"

// Chart data
const chartData = [
    { status: "Completed", value: 65, fill: "#16A249" },
    { status: "Processing", value: 20, fill: "#7C3BED" },
    { status: "Shipped", value: 10, fill: "#F59F0A" },
    { status: "Cancelled", value: 5, fill: "#EF4343" },
]

// Chart config
const chartConfig = {
    completed: {
        label: "Completed",
        color: "#16A249",
    },
    processing: {
        label: "Processing",
        color: "#7C3BED",
    },
    shipped: {
        label: "Shipped",
        color: "#F59F0A",
    },
    cancelled: {
        label: "Cancelled",
        color: "#EF4343",
    },
} satisfies ChartConfig

export function OrderStatusChart() {
    return (
        <div className="bg-[#12151C] rounded-xl p-6 border border-[#20273C] shadow-sm max-w-[33%] w-full">
            <h2 className="text-2xl font-semibold text-white">Order Status</h2>

            <ChartContainer config={chartConfig} className="w-full h-80">
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="status"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        stroke="white"
                        strokeWidth={1}
                        isAnimationActive={true}
                        animationDuration={1000}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
            </ChartContainer>

            {/* Legend */}
            <div className="flex flex-col gap-2 text-sm">
                {chartData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.fill }}
                            ></div>
                            <span className="text-gray-300">{item.status}</span>
                        </div>
                        <span className="text-white font-medium">{item.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    )
}