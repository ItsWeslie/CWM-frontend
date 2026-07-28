import React from 'react'
import { format } from "date-fns"
import { Calendar as CalendarIcon, TrendingUp, TrendingDown, Receipt, Loader2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function AccountsTransactions({ transactions, isLoading }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-lg font-semibold tracking-tight mb-2">Last 5 Transactions</h3>
      <div className="rounded-md border bg-card shadow-sm overflow-hidden flex-1 flex flex-col">
        {isLoading.fetch ? (
          <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
            <Loader2 className="h-7 w-7 animate-spin text-primary/60 mb-2" />
            <p className="text-sm font-medium text-foreground">Loading transactions...</p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
            <Receipt className="h-10 w-10 text-muted-foreground/30 mb-2" />
            <p className="text-base font-medium text-foreground">No transactions found</p>
            <p className="text-xs">Transactions will appear here once available.</p>
          </div>
        ) : (
          <Table className="h-79">
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.slice(0, 5).map((tx) => (
                <TableRow key={tx.id || tx._id}>
                  <TableCell>
                    <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">{tx.id || tx._id}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-muted-foreground whitespace-nowrap text-xs">
                      <CalendarIcon className="mr-1.5 h-3 w-3" />
                      {tx.date ? format(new Date(tx.date), "MMM dd, yyyy") : "N/A"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[11px] px-1.5 py-0",
                        tx.type === "income"
                          ? "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-200"
                          : "bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200"
                      )}
                    >
                      {tx.type === "income" ? (
                        <TrendingUp className="mr-1 h-2.5 w-2.5" />
                      ) : (
                        <TrendingDown className="mr-1 h-2.5 w-2.5" />
                      )}
                      {tx.type?.charAt(0).toUpperCase() + tx.type?.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[160px] truncate text-muted-foreground text-xs">{tx.description || "N/A"}</TableCell>
                  <TableCell className="text-right">
                    <span className={cn(
                      "font-semibold text-sm",
                      tx.type === "income" ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"
                    )}>
                      {tx.type === "income" ? "+" : "-"}₹{tx.amount?.toLocaleString() || "0"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}
