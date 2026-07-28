import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const transactions = [
  {
    id: "TRX-001",
    date: "2024-03-12",
    description: "Tithes & Offerings",
    type: "Inward",
    amount: "$1,200.00",
  },
  {
    id: "TRX-002",
    date: "2024-03-11",
    description: "Utility Bill Payment",
    type: "Outward",
    amount: "$340.50",
  },
  {
    id: "TRX-003",
    date: "2024-03-10",
    description: "Building Fund Donation",
    type: "Inward",
    amount: "$500.00",
  },
  {
    id: "TRX-004",
    date: "2024-03-09",
    description: "Office Supplies",
    type: "Outward",
    amount: "$120.00",
  },
  {
    id: "TRX-005",
    date: "2024-03-08",
    description: "Youth Event Regis.",
    type: "Inward",
    amount: "$250.00",
  },
]

export function RecentTransactions() {
  return (
    <Card className="col-span-2 border-border/50 shadow-sm h-full max-h-[400px] overflow-hidden flex flex-col">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>
          Your latest financial movements from the ledger.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((trx) => (
              <TableRow key={trx.id}>
                <TableCell className="text-muted-foreground">{trx.date}</TableCell>
                <TableCell className="font-medium">{trx.description}</TableCell>
                <TableCell>
                  <Badge variant={trx.type === "Inward" ? "default" : "secondary"} className={trx.type === "Outward" ? "bg-destructive/10 text-destructive hover:bg-destructive/20 border-transparent" : "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-transparent"}>
                    {trx.type}
                  </Badge>
                </TableCell>
                <TableCell className={`text-right font-semibold ${trx.type === "Outward" ? "text-destructive" : "text-emerald-600"}`}>
                  {trx.type === "Inward" ? "+" : "-"}{trx.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
