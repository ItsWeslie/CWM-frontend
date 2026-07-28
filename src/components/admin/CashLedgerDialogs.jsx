import React from 'react'
import { format } from "date-fns"
import { Calendar as CalendarIcon, Download, Loader2, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

export default function CashLedgerDialogs({
  isDownloadOpen,
  setIsDownloadOpen,
  reportFromDate,
  setReportFromDate,
  reportToDate,
  setReportToDate,
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  reportValidation,
  setReportValidation,
  handleDownloadReport,
  isLoading,
  availableYears,
  MONTHS
}) {
  return (
    <>
      {/* Download Report Dialog */}
      <Dialog open={isDownloadOpen} onOpenChange={setIsDownloadOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Download Report
            </DialogTitle>
            <DialogDescription>
              Select filters to generate a cash ledger report. All fields are optional, but some have dependencies.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleDownloadReport}>
            <div className="grid gap-5 py-4">
            {/* Date Range */}
            <div className="grid gap-2">
              <Label className="text-sm font-medium">Date Range <span className="text-muted-foreground text-xs font-normal">(optional)</span></Label>
              <p className="text-[11px] text-muted-foreground -mt-1">If you select a 'From' date, 'To' date is required.</p>
              <div className="flex items-center gap-3">
                {/* From Date */}
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground mb-1 block">From</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !reportFromDate && "text-muted-foreground"
                        )}
                        size="sm"
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                        {reportFromDate ? format(reportFromDate, "MMM dd, yyyy") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={reportFromDate}
                        onSelect={(d) => {
                          setReportFromDate(d)
                          setReportValidation("")
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <span className="text-muted-foreground text-xs mt-5">to</span>

                {/* To Date */}
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground mb-1 block">To</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !reportToDate && "text-muted-foreground"
                        )}
                        size="sm"
                      >
                        <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                        {reportToDate ? format(reportToDate, "MMM dd, yyyy") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={reportToDate}
                        onSelect={(d) => {
                          setReportToDate(d)
                          setReportValidation("")
                        }}
                        initialFocus
                        disabled={(date) => reportFromDate ? date < reportFromDate : false}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              {/* Clear dates */}
              {(reportFromDate || reportToDate) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-fit text-xs text-muted-foreground hover:text-foreground h-6 px-2"
                  onClick={() => {
                    setReportFromDate(null)
                    setReportToDate(null)
                    setReportValidation("")
                  }}
                >
                  <X className="mr-1 h-3 w-3" /> Clear dates
                </Button>
              )}
            </div>

            {/* Month + Year */}
            <div className="grid gap-2">
              <Label className="text-sm font-medium">Month & Year <span className="text-muted-foreground text-xs font-normal">(optional)</span></Label>
              <p className="text-[11px] text-muted-foreground -mt-1">If you select a month, year is required.</p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground mb-1 block">Month</Label>
                  <Select
                    value={reportMonth}
                    onValueChange={(val) => {
                      setReportMonth(val)
                      setReportValidation("")
                    }}
                  >
                    <SelectTrigger size="sm">
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      {MONTHS.map((month) => (
                        <SelectItem key={month} value={month}>{month}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground mb-1 block">Year</Label>
                  <Select
                    value={reportYear}
                    onValueChange={(val) => {
                      setReportYear(val)
                      setReportValidation("")
                    }}
                  >
                    <SelectTrigger size="sm">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableYears.map((year) => (
                        <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {/* Clear month/year */}
              {(reportMonth || reportYear) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-fit text-xs text-muted-foreground hover:text-foreground h-6 px-2"
                  onClick={() => {
                    setReportMonth("")
                    setReportYear("")
                    setReportValidation("")
                  }}
                >
                  <X className="mr-1 h-3 w-3" /> Clear month & year
                </Button>
              )}
            </div>

            {/* Validation Error */}
            {reportValidation && (
              <div className="flex items-center gap-2 text-destructive text-xs font-medium bg-destructive/10 px-3 py-2 rounded-md">
                <X className="h-4 w-4 shrink-0" />
                {reportValidation}
              </div>
            )}

            {/* Summary of selected filters */}
            {(reportFromDate || reportToDate || reportMonth || reportYear) && !reportValidation && (
              <div className="bg-muted/50 rounded-md px-3 py-2 text-xs text-muted-foreground space-y-0.5">
                <p className="font-medium text-foreground text-xs mb-1">Report will include:</p>
                {reportFromDate && reportToDate && (
                  <p>📅 Date range: {format(reportFromDate, "MMM dd, yyyy")} — {format(reportToDate, "MMM dd, yyyy")}</p>
                )}
                {reportMonth && <p>📆 Month: {reportMonth}</p>}
                {reportYear && <p>📆 Year: {reportYear}</p>}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsDownloadOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading.download}>
              {isLoading.download && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
