// components/RecentOrdersTable.tsx
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const getStatusColor = () => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-[#122320] text-[#16A249]"
      case "processing":
        return "bg-[#1C1931] text-[#4E35ED]"
      case "pending":
        return "bg-[#28231A] text-[#F57F15]"
      case "cancelled":
        return "bg-[#281A20] text-[#BB2020]"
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

export function RecentOrdersTable() {
  const orders = [
    { id: "#12847", customer: "John Doe", date: "2024-01-15", status: "Completed", amount: "$299.99" },
    { id: "#12846", customer: "Sarah Smith", date: "2024-01-15", status: "Processing", amount: "$159.50" },
    { id: "#12845", customer: "Mike Johnson", date: "2024-01-14", status: "Pending", amount: "$89.99" },
    { id: "#12844", customer: "Emma Wilson", date: "2024-01-14", status: "Cancelled", amount: "$45.00" },
    { id: "#12843", customer: "David Brown", date: "2024-01-13", status: "Completed", amount: "$199.99" },
  ]

  return (
    <div className="bg-[#12151C] rounded-xl p-6 border border-[#20273C] shadow-sm max-w-[65%] w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Recent Orders</h2>
        <Button 
          variant="outline" 
          size="sm" 
          className="text-white border px-3 bg-[#0f1115] border-[#1D212C] hover:bg-[#1D212C]"
        >
          View All
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="border-b border-[#20273C] hover:bg-transparent">
            <TableHead className="text-base font-medium text-[#94a3b8] py-4">
              Order ID
            </TableHead>
            <TableHead className="text-base font-medium text-[#94a3b8] py-4">
              Customer
            </TableHead>
            <TableHead className="text-base font-medium text-[#94a3b8] py-4">
              Date
            </TableHead>
            <TableHead className="text-base font-medium text-[#94a3b8] py-4">
              Status
            </TableHead>
            <TableHead className="text-base font-medium text-[#94a3b8] py-4">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow 
              key={order.id} 
              className="border-b border-[#20273C] hover:bg-[#14171F] transition-colors"
            >
              <TableCell className="text-sm text-[#edf2f7] py-6">{order.id}</TableCell>
              <TableCell className="text-[#edf2f7] text-base">{order.customer}</TableCell>
              <TableCell className="text-[#94a3b8] text-base">{order.date}</TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell className="font-semibold text-base text-[#edf2f7]">{order.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}