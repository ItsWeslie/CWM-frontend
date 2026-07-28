import React from "react"
import { Marquee } from "@/components/ui/marquee"
import { OverviewCards } from "@/components/admin/OverviewCards"
import { CashFlowChart } from "@/components/admin/CashFlowChart"
import { QuickActions } from "@/components/admin/QuickActions"
import { RecentTransactions } from "@/components/admin/RecentTransactions"
import { OverviewCalendar } from "@/components/admin/OverviewCalendar"
import { Badge } from "@/components/ui/badge"
import { Bell } from "lucide-react"

export default function Overview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-10">
      
      {/* Event Marquee */}
      <div className="bg-blue-900/5 border border-blue-900/10 rounded-xl px-2 overflow-hidden flex items-center shadow-sm relative">
        <div className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-linear-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-linear-to-l from-background to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-2 pl-2 pr-4 z-20 bg-background/80 backdrop-blur-sm border-r border-border drop-shadow-sm h-full py-2 rounded-l-full -ml-2">
          <Bell className="h-4 w-4 text-amber-500 animate-pulse" />
          <span className="text-sm font-semibold tracking-tight whitespace-nowrap text-blue-900">Live Updates</span>
        </div>
        
        <Marquee pauseOnHover className="w-full flex-1 [--gap:2rem] py-2">
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">Event</Badge>
            <span className="text-muted-foreground mr-8">Sunday Service starting at 10:00 AM this weekend.</span>
            
            <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-200">Finance</Badge>
            <span className="text-muted-foreground mr-8">Monthly budget review approved by the board.</span>
            
            <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">Community</Badge>
            <span className="text-muted-foreground mr-8">Welcome 15 new members who joined this week!</span>
            
            <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">Reminder</Badge>
            <span className="text-muted-foreground">Youth camp registration closes in 3 days.</span>
          </div>
        </Marquee>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Metrics Overview</h2>
        <OverviewCards />
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <CashFlowChart />
        </div>
        <div className="md:col-span-1">
          <QuickActions />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <RecentTransactions />
        </div>
        <div className="md:col-span-1">
          <OverviewCalendar />
        </div>
      </div>
      
    </div>
  )
}
