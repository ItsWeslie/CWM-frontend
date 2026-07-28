import React from 'react'
import { CreditCard, CheckCircle2, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function CashLedgerSummaryCards({ summary }) {
  return (
    <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
      {/* Total Subscription Amount */}
      <Card className="relative overflow-hidden" size="sm">
        <CardHeader className="flex flex-row items-center justify-between pb-1">
          <CardTitle className="text-xs font-medium text-muted-foreground">Total Subscription</CardTitle>
          <div className="rounded-full bg-blue-100 p-1.5 dark:bg-blue-900/50">
            <CreditCard className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-blue-700 dark:text-blue-400">
            ₹{summary.totalAmount?.toLocaleString() || "0"}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">All time</p>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600" />
      </Card>

      {/* Total Paid */}
      <Card className="relative overflow-hidden" size="sm">
        <CardHeader className="flex flex-row items-center justify-between pb-1">
          <CardTitle className="text-xs font-medium text-muted-foreground">Total Paid</CardTitle>
          <div className="rounded-full bg-emerald-100 p-1.5 dark:bg-emerald-900/50">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
            ₹{summary.totalPaid?.toLocaleString() || "0"}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">Collected</p>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-600" />
      </Card>

      {/* Total Pending */}
      <Card className="relative overflow-hidden" size="sm">
        <CardHeader className="flex flex-row items-center justify-between pb-1">
          <CardTitle className="text-xs font-medium text-muted-foreground">Total Pending</CardTitle>
          <div className="rounded-full bg-amber-100 p-1.5 dark:bg-amber-900/50">
            <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-amber-700 dark:text-amber-400">
            ₹{summary.totalPending?.toLocaleString() || "0"}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">Outstanding</p>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600" />
      </Card>
    </div>
  )
}
