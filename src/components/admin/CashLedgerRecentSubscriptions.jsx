import React from 'react'
import { format } from "date-fns"
import { Loader2, Receipt, Calendar as CalendarIcon, CheckCircle2, Clock } from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

export default function CashLedgerRecentSubscriptions({ isLoading, subscriptions }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-lg font-semibold tracking-tight mb-2">Last 5 Subscriptions</h3>
      <div className="rounded-md border bg-card shadow-sm overflow-hidden flex-1 flex flex-col">
        {isLoading.fetch ? (
          <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
            <Loader2 className="h-7 w-7 animate-spin text-primary/60 mb-2" />
            <p className="text-sm font-medium text-foreground">Loading subscriptions...</p>
          </div>
        ) : subscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
            <Receipt className="h-10 w-10 text-muted-foreground/30 mb-2" />
            <p className="text-base font-medium text-foreground">No subscriptions found</p>
            <p className="text-xs">Subscription data will appear here once available.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.slice(0, 5).map((sub) => (
                <TableRow key={sub.id || sub._id}>
                  <TableCell>
                    <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">{sub.id || sub._id}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-muted-foreground whitespace-nowrap text-xs">
                      <CalendarIcon className="mr-1.5 h-3 w-3" />
                      {sub.date ? format(new Date(sub.date), "MMM dd, yyyy") : "N/A"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-foreground">{sub.memberName || "N/A"}</span>
                      <span className="text-[10px] text-muted-foreground font-mono">{sub.memberId || ""}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[11px] px-1.5 py-0",
                        sub.paymentStatus === "Paid"
                          ? "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-200"
                          : "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900 dark:text-amber-200"
                      )}
                    >
                      {sub.paymentStatus === "Paid" ? (
                        <CheckCircle2 className="mr-1 h-2.5 w-2.5" />
                      ) : (
                        <Clock className="mr-1 h-2.5 w-2.5" />
                      )}
                      {sub.paymentStatus || "Unknown"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-semibold text-sm text-foreground">
                      ₹{sub.amount?.toLocaleString() || "0"}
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
