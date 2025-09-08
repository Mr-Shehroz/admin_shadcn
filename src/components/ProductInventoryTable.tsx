// components/ProductInventoryTable.tsx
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
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-eye h-4 w-4" data-lov-id="src/pages/Products.tsx:218:28" data-lov-name="Eye" data-component-path="src/pages/Products.tsx" data-component-line="218" data-component-file="Products.tsx" data-component-name="Eye" data-component-content="%7B%22className%22%3A%22h-4%20w-4%22%7D"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>
    )
}

function EditIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-square-pen h-4 w-4" data-lov-id="src/pages/Products.tsx:221:28" data-lov-name="Edit" data-component-path="src/pages/Products.tsx" data-component-line="221" data-component-file="Products.tsx" data-component-name="Edit" data-component-content="%7B%22className%22%3A%22h-4%20w-4%22%7D"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path></svg>
    )
}

function DeleteIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trash2 h-4 w-4" data-lov-id="src/pages/Products.tsx:224:28" data-lov-name="Trash2" data-component-path="src/pages/Products.tsx" data-component-line="224" data-component-file="Products.tsx" data-component-name="Trash2" data-component-content="%7B%22className%22%3A%22h-4%20w-4%22%7D"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>
    )
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
    const getStatusColor = () => {
        switch (status.toLowerCase()) {
            case "active":
                return "bg-green-600 text-white"
            case "out of stock":
                return "bg-red-600 text-white"
            case "low stock":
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

export function ProductInventoryTable() {
    const products = [
        { name: "iPhone 15 Pro", category: "Electronics", price: "$999", stock: 45, status: "Active" },
        { name: "MacBook Air", category: "Electronics", price: "$1299", stock: 23, status: "Active" },
        { name: "AirPods Pro", category: "Electronics", price: "$249", stock: 0, status: "Out of Stock" },
        { name: "iPad Pro", category: "Electronics", price: "$799", stock: 12, status: "Low Stock" },
        { name: "Apple Watch", category: "Electronics", price: "$399", stock: 67, status: "Active" },
    ]

    return (
        <div className="bg-[#0F1115] rounded-xl p-6 border border-[#20273C] shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-[#edf2f7]">Product Inventory</h2>
            </div>

            <Table>
                <TableHeader>
                    <TableRow className="border-b border-[#20273C] hover:bg-transparent">
                        <TableHead className="text-base font-medium text-[#94a3b8]">Product</TableHead>
                        <TableHead className="text-base font-medium text-[#94a3b8]">Category</TableHead>
                        <TableHead className="text-base font-medium text-[#94a3b8]">Price</TableHead>
                        <TableHead className="text-base font-medium text-[#94a3b8]">Stock</TableHead>
                        <TableHead className="text-base font-medium text-[#94a3b8]">Status</TableHead>
                        <TableHead className="text-base font-medium text-[#94a3b8]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.map((product) => (
                        <TableRow key={product.name} className="border-b border-[#20273C] hover:bg-[#14171F] transition">
                            <TableCell className="font-medium text-white flex items-center gap-4 py-4">
                                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-package h-5 w-5 text-primary-foreground" data-lov-id="src/pages/Products.tsx:202:28" data-lov-name="Package" data-component-path="src/pages/Products.tsx" data-component-line="202" data-component-file="Products.tsx" data-component-name="Package" data-component-content="%7B%22className%22%3A%22h-5%20w-5%20text-primary-foreground%22%7D"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path><path d="m7.5 4.27 9 5.15"></path></svg>
                                </div>
                                <span className="text-base font-medium text-[#edf2f7]">{product.name}</span>
                            </TableCell>
                            <TableCell className="text-[#94a3b8] text-base">{product.category}</TableCell>
                            <TableCell className="text-[#edf2f7] font-medium text-base">{product.price}</TableCell>
                            <TableCell className="text-[#edf2f7] text-base">{product.stock}</TableCell>
                            <TableCell>
                                <StatusBadge status={product.status} />
                            </TableCell>
                            <TableCell className="flex items-center gap-4">
                                <button className="text-gray-400 hover:text-white hover:bg-[#9810FA] p-2 rounded-[8px] transition">
                                    <EyeIcon />
                                </button>
                                <button className="text-gray-400 hover:text-white hover:bg-[#9810FA] p-2 rounded-[8px] transition">
                                    <EditIcon />
                                </button>
                                <button className="text-red-500 hover:text-red-400 hover:bg-[#9810FA] p-2 rounded-[8px] transition">
                                    <DeleteIcon />
                                </button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}