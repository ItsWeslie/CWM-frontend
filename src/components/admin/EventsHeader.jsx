import React from 'react'
import { Search, Plus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function EventsHeader({ globalFilter, setGlobalFilter, handleOpenAdd }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
         <h2 className="text-3xl font-bold tracking-tight">Events</h2>
         <p className="text-muted-foreground">Manage your upcoming activities and events.</p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            value={globalFilter ?? ""}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="pl-8"
          />
        </div>
        <Button onClick={handleOpenAdd} className="w-full sm:w-auto shrink-0">
          <Plus className="mr-2 h-4 w-4" /> Add Event
        </Button>
      </div>
    </div>
  )
}
