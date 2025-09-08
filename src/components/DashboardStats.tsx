// components/DashboardStats.tsx
import {
    Button,
} from "@/components/ui/button"
import { Card } from "@/components/ui/card"

// Icons
function CubeIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-package h-5 w-5 text-primary-foreground" data-lov-id="src/pages/Dashboard.tsx:114:24" data-lov-name="Package" data-component-path="src/pages/Dashboard.tsx" data-component-line="114" data-component-file="Dashboard.tsx" data-component-name="Package" data-component-content="%7B%22className%22%3A%22h-5%20w-5%20text-primary-foreground%22%7D"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path><path d="m7.5 4.27 9 5.15"></path></svg>
    )
}

function ShoppingCartIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="21" r="1"></circle>
            <circle cx="19" cy="21" r="1"></circle>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
        </svg>
    )
}

function UserIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5.422"></path>
            <circle cx="9" cy="7" r="4"></circle>
        </svg>
    )
}

// Custom button with icon
// Custom button with icon
import { ButtonHTMLAttributes, ReactNode } from "react";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
};

function ActionButton({ children, ...props }: ActionButtonProps) {
    return (
        <Button
            variant="outline"
            className="w-full justify-start bg-[#1A1E2B] gap-4 text-white hover:bg-[#1D212C] border border-[#20273C]"
            {...props}
        >
            {children}
        </Button>
    )
}
export function DashboardStats() {
    const topProducts = [
        { name: "iPhone 15 Pro", sales: "234", revenue: "$234,000" },
        { name: "MacBook Air", sales: "156", revenue: "$156,000" },
        { name: "AirPods Pro", sales: "98", revenue: "$24,500" },
        { name: "iPad Pro", sales: "67", revenue: "$67,000" },
    ]

    return (
        <div className="space-y-6 max-w-[33%] w-full">
            {/* Top Products */}
            <Card className="bg-[#12151C] border border-[#20273C] rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Top Products</h2>
                </div>

                <ul className="space-y-4">
                    {topProducts.map((product, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-between p-3 bg-[#14171F] rounded-lg hover:bg-[#141821] transition"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                                    <CubeIcon />
                                </div>
                                <div>
                                    <p className="font-medium text-white">{product.name}</p>
                                    <p className="text-sm text-gray-400">{product.sales} sales</p>
                                </div>
                            </div>
                            <span className="text-[#16993E] font-medium">{product.revenue}</span>
                        </li>
                    ))}
                </ul>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-[#12151C] border border-[#20273C] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
                <div className="space-y-3">
                    <ActionButton>
                        <CubeIcon /> Add New Product
                    </ActionButton>
                    <ActionButton>
                        <ShoppingCartIcon /> Process Orders
                    </ActionButton>
                    <ActionButton>
                        <UserIcon /> Manage Customers
                    </ActionButton>
                </div>
            </Card>
        </div>
    )
}