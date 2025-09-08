import { AppSidebar } from "@/components/app-sidebar"
import { DashboardStats } from "@/components/DashboardStats"
import { RecentOrdersTable } from "@/components/RecentOrdersTable"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="bg-[#0F1115] min-h-screen">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-[#20273C] px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>

          <main className="px-8 py-3">

            <section className="flex justify-between items-center text-white">
              <div>
                <h2 className="text-3xl font-bold text-white">Dashboard</h2>
                <p className="text-base font-normal text-[#94a3b8] mt-2">Welcome back! Here`s what`s happening with your store.</p>
              </div>
              <div>
                <button className="text-sm cursor-pointer font-medium text-white flex justify-center items-center gap-3 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-[0.75rem]">Add Products</button>
              </div>
            </section>

            <section className="text-white flex items-center gap-6 justify-between mt-7">

              <div className="flex justify-between items-center max-w-[440px] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Total Revenue</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">$45,231.89</h3>
                  <p className="text-sm font-medium text-[#16A243] mt-1">+20.1% from last month</p>
                </div>
                <div className="box-border border-0 bg-[#1B202D] p-3 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16A243" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-dollar-sign h-6 w-6 text-success" data-lov-id="src/components/StatsCard.tsx:42:10" data-lov-name="Icon" data-component-path="src/components/StatsCard.tsx" data-component-line="42" data-component-file="StatsCard.tsx" data-component-name="Icon" data-component-content="%7B%7D"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                </div>
              </div>

              <div className="flex justify-between items-center max-w-[440px] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Orders</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">1,234</h3>
                  <p className="text-sm font-medium text-[#16A243] mt-1">+180 from yesterday</p>
                </div>
                <div className="box-border border-0 bg-[#1B202D] p-3 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3BED" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-shopping-cart h-6 w-6 text-primary" data-lov-id="src/components/StatsCard.tsx:42:10" data-lov-name="Icon" data-component-path="src/components/StatsCard.tsx" data-component-line="42" data-component-file="StatsCard.tsx" data-component-name="Icon" data-component-content="%7B%7D"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
                </div>
              </div>

              <div className="flex justify-between items-center max-w-[440px] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Customers</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">892</h3>
                  <p className="text-sm font-medium text-[#16A243] mt-1">+12% from last month</p>
                </div>
                <div className="box-border border-0 bg-[#1B202D] p-3 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59F0A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-users h-6 w-6 text-warning" data-lov-id="src/components/StatsCard.tsx:42:10" data-lov-name="Icon" data-component-path="src/components/StatsCard.tsx" data-component-line="42" data-component-file="StatsCard.tsx" data-component-name="Icon" data-component-content="%7B%7D"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
              </div>

              <div className="flex justify-between items-center max-w-[440px] w-full bg-[#12151C] p-6 rounded-lg box-border border-[#20273c80] border">
                <div>
                  <h5 className="text-sm font-medium text-[#94a3b8]">Conversion Rate</h5>
                  <h3 className="text-2xl font-bold text-white mt-1">3.24%</h3>
                  <p className="text-sm font-medium text-[#EF4343] mt-1">-0.1% from last week</p>
                </div>
                <div className="box-border border-0 bg-[#1B202D] p-3 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trending-up h-6 w-6 text-destructive" data-lov-id="src/components/StatsCard.tsx:42:10" data-lov-name="Icon" data-component-path="src/components/StatsCard.tsx" data-component-line="42" data-component-file="StatsCard.tsx" data-component-name="Icon" data-component-content="%7B%7D"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                </div>
              </div>
            </section>

            <section className="mt-8 flex justify-between items-start w-full">
              <RecentOrdersTable />
              <DashboardStats />
            </section>
          </main>
        </div >
      </SidebarInset>
    </SidebarProvider>
  )
}
