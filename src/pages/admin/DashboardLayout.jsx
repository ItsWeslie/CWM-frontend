import React from "react"
import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/components/admin/AppSidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardDataProvider } from "@/context/DashboardContext"

export default function DashboardLayout() {
  return (
    <DashboardDataProvider>
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full flex-1 overflow-hidden flex flex-col">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-white">
            <SidebarTrigger className="-ml-1" />
            <h1 className="text-lg font-semibold tracking-tight">Dashboard</h1>
          </header>
          <div className="flex-1 overflow-auto bg-muted/30 p-6">
            <Outlet />
          </div>
        </main>
      </SidebarProvider>
    </DashboardDataProvider>
  )
}
