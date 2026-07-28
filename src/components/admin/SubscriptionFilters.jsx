import React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

export default function SubscriptionFilters({
  filterDate,
  setFilterDate,
  filterMonth,
  setFilterMonth,
  filterYear,
  setFilterYear,
  availableYears,
  MONTHS,
  hasActiveFilters,
  clearAllFilters
}) {
  return (
    <div className="flex flex-wrap items-end gap-4 p-4 rounded-lg border bg-card shadow-sm animate-in slide-in-from-top-2 duration-200">
      {/* Date Filter */}
      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground font-medium">Filter by Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-[180px] justify-start text-left font-normal",
                !filterDate && "text-muted-foreground"
              )}
              size="sm"
            >
              <CalendarIcon className="mr-2 h-3.5 w-3.5" />
              {filterDate ? format(filterDate, "MMM dd, yyyy") : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filterDate}
              onSelect={setFilterDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Month Filter */}
      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground font-medium">Filter by Month</Label>
        <Select value={filterMonth} onValueChange={setFilterMonth}>
          <SelectTrigger className="w-[160px]" size="sm">
            <SelectValue placeholder="All months" />
          </SelectTrigger>
          <SelectContent>
            {MONTHS.map((month) => (
              <SelectItem key={month} value={month}>{month}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Year Filter */}
      <div className="grid gap-1.5">
        <Label className="text-xs text-muted-foreground font-medium">Filter by Year</Label>
        <Select value={filterYear} onValueChange={setFilterYear}>
          <SelectTrigger className="w-[120px]" size="sm">
            <SelectValue placeholder="All years" />
          </SelectTrigger>
          <SelectContent>
            {availableYears.length > 0 ? (
              availableYears.map((year) => (
                <SelectItem key={year} value={String(year)}>{year}</SelectItem>
              ))
            ) : (
              <>
                <SelectItem value="2026">2026</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </>
            )}
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-muted-foreground hover:text-foreground">
          <X className="mr-1 h-3.5 w-3.5" /> Clear all
        </Button>
      )}
    </div>
  )
}
