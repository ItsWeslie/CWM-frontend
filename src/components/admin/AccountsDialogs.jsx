import React from 'react'
import { format } from "date-fns"
import { Calendar as CalendarIcon, Loader2, Upload, X, FileWarning, ImageIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

export default function AccountsDialogs({
  isAddOpen, setIsAddOpen, handleAdd,
  isEditOpen, setIsEditOpen, handleEdit,
  isViewOpen, setIsViewOpen,
  isDeleteOpen, setIsDeleteOpen, handleDelete,
  formData, setFormData,
  isLoading,
  selectedPayment,
  imagePreview,
  imageSizeWarning,
  handleImageChange,
  clearImage
}) {
  const ImageUploadField = ({ id }) => (
    <div className="grid gap-2">
      <Label htmlFor={id}>Receipt / Image</Label>
      <div className="flex flex-col gap-2">
        <div
          className={cn(
            "relative flex items-center justify-center border-2 border-dashed rounded-lg p-4 transition-colors cursor-pointer hover:border-primary/50 hover:bg-muted/50",
            imageSizeWarning ? "border-destructive bg-destructive/5" : "border-muted-foreground/25"
          )}
          onClick={() => document.getElementById(id)?.click()}
        >
          <input
            id={id}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
          {imagePreview ? (
            <div className="relative w-full">
              <img
                src={imagePreview}
                alt="Preview"
                className="max-h-32 mx-auto rounded-md object-contain"
              />
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute top-0 right-0 h-6 w-6 rounded-full"
                onClick={(e) => {
                  e.stopPropagation()
                  clearImage()
                }}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 text-muted-foreground py-2">
              <Upload className="h-8 w-8 text-muted-foreground/50" />
              <span className="text-xs font-medium">Click to upload image</span>
              <span className="text-[10px]">Max size: 2MB</span>
            </div>
          )}
        </div>
        {imageSizeWarning && (
          <div className="flex items-center gap-2 text-destructive text-xs font-medium bg-destructive/10 px-3 py-2 rounded-md">
            <FileWarning className="h-4 w-4 shrink-0" />
            File exceeds 2MB limit. Please choose a smaller file.
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Add Payment Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Payment</DialogTitle>
            <DialogDescription>
              Fill in the payment details below. Click save when done.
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
                  placeholder="e.g. 1500"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  min="0"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="add-paidTo">Paid To *</Label>
                <Input
                  id="add-paidTo"
                  placeholder="e.g. City Hall"
                  value={formData.paidTo}
                  onChange={(e) => setFormData({ ...formData, paidTo: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="add-description">Description</Label>
                <Textarea
                  id="add-description"
                  placeholder="Payment description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <ImageUploadField id="add-image-upload" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isLoading.add || imageSizeWarning}>
                {isLoading.add && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Payment
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Payment Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Payment</DialogTitle>
            <DialogDescription>
              Make changes to the payment below.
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
                  placeholder="e.g. 1500"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  min="0"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-paidTo">Paid To *</Label>
                <Input
                  id="edit-paidTo"
                  placeholder="e.g. City Hall"
                  value={formData.paidTo}
                  onChange={(e) => setFormData({ ...formData, paidTo: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  placeholder="Payment description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <ImageUploadField id="edit-image-upload" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isLoading.edit || imageSizeWarning}>
                {isLoading.edit && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Payment Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-[520px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Payment Details</DialogTitle>
            <DialogDescription>
              Complete information about this payment.
            </DialogDescription>
          </DialogHeader>
          {selectedPayment && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-start gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">ID</span>
                <span className="col-span-3 font-medium bg-muted px-2 py-1 rounded inline-block w-fit text-xs break-all">
                  {selectedPayment.id || selectedPayment._id}
                </span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Date</span>
                <span className="col-span-3 font-medium text-foreground">
                  {selectedPayment.date ? format(new Date(selectedPayment.date), "MMMM dd, yyyy") : "N/A"}
                </span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Month</span>
                <span className="col-span-3 text-foreground">{selectedPayment.month || "N/A"}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Year</span>
                <span className="col-span-3 text-foreground">{selectedPayment.year || "N/A"}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Amount</span>
                <span className="col-span-3 font-semibold text-foreground">₹{selectedPayment.amount?.toLocaleString() || "0"}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Paid To</span>
                <span className="col-span-3 text-foreground">{selectedPayment.paidTo || "N/A"}</span>
              </div>
              <div className="grid grid-cols-4 items-start gap-4 border-b pb-3">
                <span className="text-right font-medium text-muted-foreground mr-1">Description</span>
                <span className="col-span-3 text-foreground text-sm leading-relaxed">{selectedPayment.description || "N/A"}</span>
              </div>
              <div className="grid grid-cols-4 items-start gap-4 pt-1">
                <span className="text-right font-medium text-muted-foreground mr-1">Image</span>
                <div className="col-span-3">
                  {selectedPayment.image ? (
                    <img
                      src={selectedPayment.image}
                      alt="Payment receipt"
                      className="max-h-48 rounded-md border object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <ImageIcon className="h-4 w-4" />
                      <span className="text-sm">No image attached</span>
                    </div>
                  )}
                </div>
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
              the payment <strong className="text-foreground">{selectedPayment?.id || selectedPayment?._id}</strong> paid to{" "}
              <strong className="text-foreground">{selectedPayment?.paidTo}</strong> and remove its data from our servers.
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
