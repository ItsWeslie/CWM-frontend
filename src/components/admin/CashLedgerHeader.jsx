import React from 'react'
import { Download } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function CashLedgerHeader({ handleOpenDownload }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Cash Ledger</h2>
        <p className="text-muted-foreground">Track subscription payments, outstanding balances, and generate reports.</p>
      </div>
      <Button onClick={handleOpenDownload} variant="outline" className="shrink-0">
        <Download className="mr-2 h-4 w-4" />
        Download Report
      </Button>
    </div>
  )
}
