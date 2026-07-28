import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, CreditCard, CalendarDays, Receipt, UserPlus } from "lucide-react"

export function QuickActions() {
  return (
    <Card className="col-span-1 border-border/50 shadow-sm h-full">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Shortcut to frequent tasks.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Button className="w-full justify-start gap-2 bg-blue-900 hover:bg-blue-800 text-white" size="lg">
          <UserPlus className="h-4 w-4" />
          Add New Member
        </Button>
        <Button variant="outline" className="w-full justify-start gap-2" size="lg">
          <Receipt className="h-4 w-4 text-emerald-600" />
          Record Inward
        </Button>
        <Button variant="outline" className="w-full justify-start gap-2" size="lg">
          <CreditCard className="h-4 w-4 text-destructive" />
          Record Outward
        </Button>
        <Button variant="outline" className="w-full justify-start gap-2" size="lg">
          <CalendarDays className="h-4 w-4 text-amber-500" />
          Schedule Event
        </Button>
      </CardContent>
    </Card>
  )
}
