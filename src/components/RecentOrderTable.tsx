// components/RecentOrdersTable.tsx
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

// Icons
function EyeIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-eye h-4 w-4" data-lov-id="src/pages/Orders.tsx:268:26" data-lov-name="Eye" data-component-path="src/pages/Orders.tsx" data-component-line="268" data-component-file="Orders.tsx" data-component-name="Eye" data-component-content="%7B%22className%22%3A%22h-4%20w-4%22%7D"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>
    )
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
    const getStatusColor = () => {
        switch (status.toLowerCase()) {
            case "completed":
                return "bg-green-600 text-white"
            case "processing":
                return "bg-purple-600 text-white"
            case "shipped":
                return "bg-yellow-600 text-white"
            default:
                return "bg-gray-600 text-white"
        }
    }

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
            {status}
        </span>
    )
}

export function RecentOrderTable() {
    const orders = [
        { id: "#ORD-001", customer: "John Doe", date: "2024-01-15", status: "Completed", items: "3 items", total: "$299.99" },
        { id: "#ORD-002", customer: "Jane Smith", date: "2024-01-15", status: "Processing", items: "2 items", total: "$149.50" },
        { id: "#ORD-003", customer: "Mike Johnson", date: "2024-01-14", status: "Shipped", items: "1 item", total: "$89.99" },
        { id: "#ORD-004", customer: "Sarah Wilson", date: "2024-01-14", status: "Processing", items: "2 items", total: "$199.99" },
        { id: "#ORD-005", customer: "David Brown", date: "2024-01-13", status: "Completed", items: "4 items", total: "$349.99" },
    ]

    return (
        <div className="bg-[#12151C] rounded-xl p-6 border border-[#20273C] shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-white">Recent Orders</h2>
            </div>

            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-[#20273C]">
                        <TableHead className="text-base font-medium text-[#94A3B8]">Order ID</TableHead>
                        <TableHead className="text-base font-medium text-[#94A3B8]">Customer</TableHead>
                        <TableHead className="text-base font-medium text-[#94A3B8]">Date</TableHead>
                        <TableHead className="text-base font-medium text-[#94A3B8]">Status</TableHead>
                        <TableHead className="text-base font-medium text-[#94A3B8]">Items</TableHead>
                        <TableHead className="text-base font-medium text-[#94A3B8]">Total</TableHead>
                        <TableHead className="text-base font-medium text-[#94A3B8]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order.id} className="border-b border-[#20273C] hover:bg-[#14171F] transition">
                            <TableCell className="font-medium text-white flex items-center gap-4 py-4">
                                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-package h-5 w-5 text-primary-foreground" data-lov-id="src/pages/Orders.tsx:252:28" data-lov-name="Package" data-component-path="src/pages/Orders.tsx" data-component-line="252" data-component-file="Orders.tsx" data-component-name="Package" data-component-content="%7B%22className%22%3A%22h-5%20w-5%20text-primary-foreground%22%7D"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path><path d="m7.5 4.27 9 5.15"></path></svg>
                                </div>
                                <span className="text-base font-medium text-[#edf2f7]">{order.id}</span>
                            </TableCell>
                            <TableCell className="text-base text-[#edf2f7]">{order.customer}</TableCell>
                            <TableCell className="text-base text-[#94a3b8]">{order.date}</TableCell>
                            <TableCell>
                                <StatusBadge status={order.status} />
                            </TableCell>
                            <TableCell className="text-base text-[#94a3b8]">{order.items}</TableCell>
                            <TableCell className="text-[#edf2f7] font-semibold text-base">{order.total}</TableCell>
                            <TableCell className="flex items-center gap-2">
                                <button className="text-[#edf2f7] hover:text-white hover:bg-purple-600 p-2 rounded-[8px] transition">
                                    <EyeIcon />
                                </button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}