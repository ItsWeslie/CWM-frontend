import React, { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export function OverviewCalendar() {
  const [date, setDate] = useState(new Date())

  return (
    <Card className="col-span-1 border-border/50 shadow-sm flex flex-col h-full items-center">
      <CardHeader className="w-full text-left">
        <CardTitle>Calendar</CardTitle>
        <CardDescription>Select a date to view events.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex justify-center items-start pt-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border border-border/40 shadow-sm"
        />
      </CardContent>
    </Card>
  )
}
