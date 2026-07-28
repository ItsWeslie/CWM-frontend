import React from 'react'
import { format } from "date-fns"
import { Calendar as CalendarIcon, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

export default function SubscriptionDialogs({
  isAddOpen, setIsAddOpen, handleAdd,
  isEditOpen, setIsEditOpen, handleEdit,
  isViewOpen, setIsViewOpen,
  isDeleteOpen, setIsDeleteOpen, handleDelete,
  formData, setFormData,
  isLoading,
  selectedSubscription
}) {
  return (
    <>
      {/* Add Subscription Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Subscription</DialogTitle>
            <DialogDescription>
              Fill in the subscription details below. Click save when done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="add-date">Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="add-date"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={(dateVal) => setFormData({ ...formData, date: dateVal })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="add-amount">Amount *</Label>
                <Input
                  id="add-amount"
                  type="number"
                  placeholder="e.g. 500"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  min="0"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="add-memberId">Member ID *</Label>
                <Input
                  id="add-memberId"
                  placeholder="e.g. MEM001"
                  value={formData.memberId}
                  onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="add-paymentStatus">Payment Status *</Label>
                <Select value={formData.paymentStatus} onValueChange={(val) => setFormData({ ...formData, paymentStatus: val })} required>
                  <SelectTrigger id="add-paymentStatus">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Paid">Paid</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isLoading.add}>
                {isLoading.add && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Subscription
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Subscription Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Subscription</DialogTitle>
            <DialogDescription>
              Make changes to the subscription below.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEdit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-date">Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="edit-date"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={(dateVal) => setFormData({ ...formData, date: dateVal })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-amount">Amount *</Label>
                <Input
                  id="edit-amount"
                  type="number"
                  placeholder="e.g. 500"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  min="0"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-memberId">Member ID *</Label>
                <Input
                  id="edit-memberId"
                  placeholder="e.g. MEM001"
                  value={formData.memberId}
                  onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-paymentStatus">Payment Status *</Label>
                <Select value={formData.paymentStatus} onValueChange={(val) => setFormData({ ...formData, paymentStatus: val })} required>
                  <SelectTrigger id="edit-paymentStatus">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Paid">Paid</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isLoading.edit}>
                {isLoading.edit && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Subscription Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Subscription Details</DialogTitle>
            <DialogDescription>
              Complete information about this subscription.
            </DialogDescription>
          </DialogHeader>
          {selectedSubscription && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-start gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">ID</span>
                <span className="col-span-3 font-medium bg-muted px-2 py-1 rounded inline-block w-fit text-xs break-all">
                  {selectedSubscription.id || selectedSubscription._id}
                </span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Date</span>
                <span className="col-span-3 font-medium text-foreground">
                  {selectedSubscription.date ? format(new Date(selectedSubscription.date), "MMMM dd, yyyy") : "N/A"}
                </span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Month</span>
                <span className="col-span-3 text-foreground">{selectedSubscription.month || "N/A"}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Year</span>
                <span className="col-span-3 text-foreground">{selectedSubscription.year || "N/A"}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Amount</span>
                <span className="col-span-3 font-semibold text-foreground">₹{selectedSubscription.amount?.toLocaleString() || "0"}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Member ID</span>
                <span className="col-span-3 font-mono text-xs bg-muted px-2 py-1 rounded inline-block w-fit">
                  {selectedSubscription.memberId || "N/A"}
                </span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 pt-1">
                <span className="text-right font-medium text-muted-foreground mr-1">Status</span>
                <span className="col-span-3">
                  <Badge
                    variant="outline"
                    className={cn(
                      selectedSubscription.paymentStatus === "Paid"
                        ? "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-200"
                        : "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900 dark:text-amber-200"
                    )}
                  >
                    {selectedSubscription.paymentStatus || "Unknown"}
                  </Badge>
                </span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete
              the subscription <strong className="text-foreground">{selectedSubscription?.id || selectedSubscription?._id}</strong> for
              member <strong className="text-foreground">{selectedSubscription?.memberId}</strong> and remove its data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading.delete}>Cancel</AlertDialogCancel>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isLoading.delete}
            >
              {isLoading.delete && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Yes, delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
