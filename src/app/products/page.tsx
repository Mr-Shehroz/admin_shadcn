
import { AppSidebar } from '@/components/app-sidebar'
import { SalesTrendChart } from '@/components/chart-area'
import { ProductInventoryTable } from '@/components/ProductInventoryTable'
import { RevenueByMonthChart } from '@/components/RevenueByMonthChart'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'

function Products() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="bg-[#0F1115] min-h-screen">
          <div className="flex h-16 shrink-0 items-center gap-2 border-b border-[#20273C] px-4"> <SidebarTrigger /></div>
          <main className="px-8 py-3">

            <section className="flex justify-between items-center text-white">
              <div>
                <h2 className="text-3xl font-bold text-white">Products</h2>
                <p className="text-base font-normal text-[#94a3b8] mt-2">Manage your product inventory and performance.</p>
              </div>
              <div>
                <button className="text-sm cursor-pointer font-medium text-white flex justify-center items-center gap-3 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-[0.75rem]">Add Products</button>
              </div>
            </section>

            <section className="text-white flex items-center gap-6 justify-between mt-7">

              <div className="flex justify-between items-center max-w-[95%] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Total Products</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">1,234</h3>
                  <p className="text-sm font-medium text-[#16A243] mt-1">+12% from last month</p>
                </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3BED" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-package h-8 w-8 text-primary" data-lov-id="src/pages/Products.tsx:74:16" data-lov-name="Package" data-component-path="src/pages/Products.tsx" data-component-line="74" data-component-file="Products.tsx" data-component-name="Package" data-component-content="%7B%22className%22%3A%22h-8%20w-8%20text-primary%22%7D"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path><path d="m7.5 4.27 9 5.15"></path></svg>
                </div>

              <div className="flex justify-between items-center max-w-[95%] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Total Revenue</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">$45,231</h3>
                  <p className="text-sm font-medium text-[#16A243] mt-1">+8.2% from last week</p>
                </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16A249" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-dollar-sign h-8 w-8 text-success" data-lov-id="src/pages/Products.tsx:87:16" data-lov-name="DollarSign" data-component-path="src/pages/Products.tsx" data-component-line="87" data-component-file="Products.tsx" data-component-name="DollarSign" data-component-content="%7B%22className%22%3A%22h-8%20w-8%20text-success%22%7D"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                </div>

              <div className="flex justify-between items-center max-w-[95%] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Top Selling</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">iPhone 15</h3>
                  <p className="text-sm font-medium text-[#94a3b8] mt-1">234 units sold</p>
                </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59F0A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trending-up h-8 w-8 text-warning" data-lov-id="src/pages/Products.tsx:100:16" data-lov-name="TrendingUp" data-component-path="src/pages/Products.tsx" data-component-line="100" data-component-file="Products.tsx" data-component-name="TrendingUp" data-component-content="%7B%22className%22%3A%22h-8%20w-8%20text-warning%22%7D"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                </div>
            </section>

            <section className='flex justify-between items-center mt-9'>
              <SalesTrendChart/>
              <RevenueByMonthChart/>
            </section>
            <section className='mt-8'>
              <ProductInventoryTable />
            </section>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default Products