import React from 'react'
import { flexRender } from "@tanstack/react-table"
import { Loader2, IndianRupee, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function AccountsTable({ paymentTable, paymentColumns, isLoading, handleOpenAdd, filteredPaymentsLength }) {
  return (
    <>
      {/* Payment Table */}
      <div className="rounded-md border bg-card shadow-sm flex-1 overflow-hidden flex flex-col">
        {isLoading.fetch ? (
          <div className="flex flex-col items-center justify-center p-24 text-muted-foreground">
            <Loader2 className="h-10 w-10 animate-spin text-primary/60 mb-4" />
            <p className="text-lg font-medium text-foreground">Loading payments</p>
            <p className="text-sm">Please wait while we connect to our servers...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              {paymentTable.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {paymentTable.getRowModel().rows?.length ? (
                paymentTable.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={paymentColumns.length} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <IndianRupee className="h-12 w-12 text-muted-foreground/30" />
                      <p className="text-lg font-medium text-foreground">No payments found</p>
                      <p className="text-sm">Try adjusting your search or filters, or add a new payment.</p>
                      <Button variant="outline" size="sm" onClick={handleOpenAdd} className="mt-2">
                        <Plus className="mr-2 h-4 w-4" /> Add Payment
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Pagination */}
      {!isLoading.fetch && paymentTable.getPageCount() > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">
            Showing {paymentTable.getState().pagination.pageIndex * paymentTable.getState().pagination.pageSize + 1}–
            {Math.min(
              (paymentTable.getState().pagination.pageIndex + 1) * paymentTable.getState().pagination.pageSize,
              filteredPaymentsLength
            )}{" "}
            of {filteredPaymentsLength} payment{filteredPaymentsLength !== 1 ? "s" : ""}
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => paymentTable.previousPage()}
              disabled={!paymentTable.getCanPreviousPage()}
            >
              Previous
            </Button>
            <div className="text-sm text-muted-foreground px-2">
              Page {paymentTable.getState().pagination.pageIndex + 1} of {paymentTable.getPageCount()}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => paymentTable.nextPage()}
              disabled={!paymentTable.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
