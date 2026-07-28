import React from 'react'
import { flexRender } from "@tanstack/react-table"
import { Loader2, CreditCard, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function SubscriptionTable({ table, columns, isLoading, handleOpenAdd, filteredDataLength }) {
  return (
    <>
      <div className="rounded-md border bg-card shadow-sm flex-1 overflow-hidden flex flex-col">
        {isLoading.fetch ? (
          <div className="flex flex-col items-center justify-center p-24 text-muted-foreground">
            <Loader2 className="h-10 w-10 animate-spin text-primary/60 mb-4" />
            <p className="text-lg font-medium text-foreground">Loading subscriptions</p>
            <p className="text-sm">Please wait while we connect to our servers...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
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
                  <TableCell colSpan={columns.length} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <CreditCard className="h-12 w-12 text-muted-foreground/30" />
                      <p className="text-lg font-medium text-foreground">No subscriptions found</p>
                      <p className="text-sm">Try adjusting your search or filters, or add a new subscription.</p>
                      <Button variant="outline" size="sm" onClick={handleOpenAdd} className="mt-2">
                        <Plus className="mr-2 h-4 w-4" /> Add Subscription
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
      {!isLoading.fetch && table.getPageCount() > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">
            Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}–
            {Math.min(
              (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
              filteredDataLength
            )}{" "}
            of {filteredDataLength} subscription{filteredDataLength !== 1 ? "s" : ""}
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <div className="text-sm text-muted-foreground px-2">
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
