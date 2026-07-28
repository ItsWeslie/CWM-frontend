import React from 'react'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function AccountsSummaryCards({ accountSummary }) {
  return (
    <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
      {/* Income Card */}
      <Card className="relative overflow-hidden" size="sm">
        <CardHeader className="flex flex-row items-center justify-between pb-1">
          <CardTitle className="text-xs font-medium text-muted-foreground">Total Income</CardTitle>
          <div className="rounded-full bg-emerald-100 p-1.5 dark:bg-emerald-900/50">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
            ₹{accountSummary.income?.toLocaleString() || "0"}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">Current month</p>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-600" />
      </Card>

      {/* Expense Card */}
      <Card className="relative overflow-hidden" size="sm">
        <CardHeader className="flex flex-row items-center justify-between pb-1">
          <CardTitle className="text-xs font-medium text-muted-foreground">Total Expense</CardTitle>
          <div className="rounded-full bg-red-100 p-1.5 dark:bg-red-900/50">
            <TrendingDown className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-red-700 dark:text-red-400">
            ₹{accountSummary.expense?.toLocaleString() || "0"}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">Current month</p>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-400 to-red-600" />
      </Card>

      {/* Balance Card */}
      <Card className="relative overflow-hidden" size="sm">
        <CardHeader className="flex flex-row items-center justify-between pb-1">
          <CardTitle className="text-xs font-medium text-muted-foreground">Balance</CardTitle>
          <div className="rounded-full bg-blue-100 p-1.5 dark:bg-blue-900/50">
            <Wallet className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-blue-700 dark:text-blue-400">
            ₹{accountSummary.balance?.toLocaleString() || "0"}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">Current month</p>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600" />
      </Card>
    </div>
  )
}
