import React, { useState, useEffect, useMemo } from "react"
import api from "@/api/axiosConfig"
import { toast } from "sonner"
import { format } from "date-fns"
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Calendar as CalendarIcon,
  ArrowUpDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import AccountsSummaryCards from "@/components/admin/AccountsSummaryCards"
import AccountsTransactions from "@/components/admin/AccountsTransactions"
import AccountsPieChart from "@/components/admin/AccountsPieChart"
import AccountsHeader from "@/components/admin/AccountsHeader"
import AccountsFilters from "@/components/admin/AccountsFilters"
import AccountsTable from "@/components/admin/AccountsTable"
import AccountsDialogs from "@/components/admin/AccountsDialogs"
import { DashboardDataContext } from "@/context/DashboardContext"


const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB

export default function Accounts() {
  // ─── Data States ──────────────────────────────────────────
  const { 
    accountTransactions: transactions, setAccountTransactions: setTransactions,
    accountPayments: payments, setAccountPayments: setPayments,
    accountSummary, setAccountSummary,
    hasFetchedAccounts, setHasFetchedAccounts
  } = React.useContext(DashboardDataContext)

  // ─── Payment Table States ─────────────────────────────────
  const [globalFilter, setGlobalFilter] = useState("")
  const [sorting, setSorting] = useState([])

  // Filter states
  const [filterDate, setFilterDate] = useState(null)
  const [filterMonth, setFilterMonth] = useState("")
  const [filterYear, setFilterYear] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  // Selected Payment state
  const [selectedPayment, setSelectedPayment] = useState(null)

  // Initial Form Data
  const defaultFormData = { date: null, amount: "", paidTo: "", description: "", image: null }
  const [formData, setFormData] = useState(defaultFormData)
  const [imagePreview, setImagePreview] = useState(null)
  const [imageSizeWarning, setImageSizeWarning] = useState(false)

  // Loading states
  const [isLoading, setIsLoading] = useState({ fetch: true, add: false, edit: false, delete: false })

  // ─── Fetch Data ───────────────────────────────────────────
  useEffect(() => {
    if (!hasFetchedAccounts) {
      fetchAllData()
    } else {
      setIsLoading(prev => ({ ...prev, fetch: false }))
    }
  }, [hasFetchedAccounts])

  const fetchAllData = async () => {
    setIsLoading(prev => ({ ...prev, fetch: true }))
    try {
      const [txRes, payRes, summaryRes] = await Promise.allSettled([
        api.get('/admin/accounts/transactions'),
        api.get('/admin/payments'),
        api.get('/admin/accounts/summary'),
      ])

      if (txRes.status === 'fulfilled' && Array.isArray(txRes.value.data)) {
        setTransactions(txRes.value.data)
      } else {
        throw new Error("tx failed")
      }
      if (payRes.status === 'fulfilled' && Array.isArray(payRes.value.data.content)) {
        setPayments(payRes.value.data.content)
      } else {
        throw new Error("payments failed")
      }
      if (summaryRes.status === 'fulfilled' && summaryRes.value.data) {
        setAccountSummary(summaryRes.value.data)
      } else {
        throw new Error("summary failed")
      }
      setHasFetchedAccounts(true)
    } catch (error) {
      console.error(error)
      toast.error("Failed to fetch account data.")
    } finally {
      setIsLoading(prev => ({ ...prev, fetch: false }))
    }
  }

  // ─── Pie Chart Data ───────────────────────────────────────
  const currentMonthName = MONTHS[new Date().getMonth()]
  const pieChartData = useMemo(() => {
    return [
      { name: "Income", value: accountSummary.income, fill: "var(--color-income)" },
      { name: "Expense", value: accountSummary.expense, fill: "var(--color-expense)" },
      { name: "Balance", value: accountSummary.balance, fill: "var(--color-balance)" },
    ]
  }, [accountSummary])

  const chartConfig = {
    income: {
      label: "Income",
      color: "oklch(0.65 0.18 145)",
    },
    expense: {
      label: "Expense",
      color: "oklch(0.63 0.2 25)",
    },
    balance: {
      label: "Balance",
      color: "oklch(0.6 0.15 260)",
    },
  }

  // ─── Payment Table Logic ──────────────────────────────────
  const availableYears = useMemo(() => {
    const years = [...new Set(payments.map(d => d.year).filter(Boolean))]
    return years.sort((a, b) => b - a)
  }, [payments])

  const filteredPayments = useMemo(() => {
    let result = [...payments]
    if (filterDate) {
      const filterDateStr = format(filterDate, "yyyy-MM-dd")
      result = result.filter(item => {
        if (!item.date) return false
        const itemDateStr = format(new Date(item.date), "yyyy-MM-dd")
        return itemDateStr === filterDateStr
      })
    }
    if (filterMonth) {
      result = result.filter(item => item.month === filterMonth)
    }
    if (filterYear) {
      result = result.filter(item => String(item.year) === String(filterYear))
    }
    return result
  }, [payments, filterDate, filterMonth, filterYear])

  const hasActiveFilters = filterDate || filterMonth || filterYear

  const clearAllFilters = () => {
    setFilterDate(null)
    setFilterMonth("")
    setFilterYear("")
  }

  // ─── Payment Table Columns ────────────────────────────────
  const paymentColumns = [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => (
        <span className="font-mono text-xs bg-muted px-2 py-1 rounded">{row.original.id || row.original._id}</span>
      )
    },
    {
      accessorKey: "date",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="px-0 font-semibold"
        >
          Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const dateVal = row.original.date ? new Date(row.original.date) : null
        return (
          <div className="flex items-center text-muted-foreground whitespace-nowrap">
            <CalendarIcon className="mr-2 h-3.5 w-3.5" />
            {dateVal ? format(dateVal, "MMM dd, yyyy") : "N/A"}
          </div>
        )
      }
    },
    {
      accessorKey: "month",
      header: "Month",
      cell: ({ row }) => (
        <span className="text-foreground">{row.original.month || "N/A"}</span>
      )
    },
    {
      accessorKey: "year",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="px-0 font-semibold"
        >
          Year
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="text-foreground">{row.original.year || "N/A"}</span>
      )
    },
    {
      accessorKey: "amount",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="px-0 font-semibold"
        >
          Amount
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="font-semibold text-foreground">₹{row.original.amount?.toLocaleString() || "0"}</div>
      )
    },
    {
      accessorKey: "paidTo",
      header: "Paid To",
      cell: ({ row }) => (
        <span className="text-foreground">{row.original.paidTo || "N/A"}</span>
      )
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const payment = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleOpenView(payment)} className="cursor-pointer">
                <Eye className="mr-2 h-4 w-4" /> View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenEdit(payment)} className="cursor-pointer">
                <Edit className="mr-2 h-4 w-4" /> Edit Payment
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenDelete(payment)} className="cursor-pointer text-red-600 focus:text-red-500">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Payment
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const paymentTable = useReactTable({
    data: filteredPayments,
    columns: paymentColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      globalFilter,
      sorting,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
    onGlobalFilterChange: setGlobalFilter,
  })

  // ─── Image Upload Handler ────────────────────────────────
  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_FILE_SIZE) {
      setImageSizeWarning(true)
      e.target.value = ""
      return
    }

    setImageSizeWarning(false)
    setFormData(prev => ({ ...prev, image: file }))

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const clearImage = () => {
    setFormData(prev => ({ ...prev, image: null }))
    setImagePreview(null)
    setImageSizeWarning(false)
  }

  // ─── Dialog Handlers ─────────────────────────────────────
  const handleOpenAdd = () => {
    setFormData(defaultFormData)
    setImagePreview(null)
    setImageSizeWarning(false)
    setIsAddOpen(true)
  }

  const handleOpenView = (payment) => {
    setSelectedPayment(payment)
    setIsViewOpen(true)
  }

  const handleOpenEdit = (payment) => {
    setSelectedPayment(payment)
    setFormData({
      date: payment.date ? new Date(payment.date) : null,
      amount: payment.amount || "",
      paidTo: payment.paidTo || "",
      description: payment.description || "",
      image: null,
    })
    setImagePreview(payment.image || null)
    setImageSizeWarning(false)
    setIsEditOpen(true)
  }

  const handleOpenDelete = (payment) => {
    setSelectedPayment(payment)
    setIsDeleteOpen(true)
  }

  // ─── API Submission Handlers ──────────────────────────────
  const handleAdd = async (e) => {
    e.preventDefault()
    if (!formData.date || !formData.amount || !formData.paidTo) {
      toast.error("Please fill in all required fields.")
      return
    }

    setIsLoading(prev => ({ ...prev, add: true }))

    try {
      const dateObj = formData.date
      const fd = new FormData()
      fd.append("date", dateObj.toISOString())
      fd.append("month", MONTHS[dateObj.getMonth()])
      fd.append("year", String(dateObj.getFullYear()))
      fd.append("amount", Number(formData.amount))
      fd.append("paidTo", formData.paidTo)
      fd.append("description", formData.description)
      if (formData.image) {
        fd.append("image", formData.image)
      }

      const res = await api.post('/admin/payments', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      if (res.data) {
        setPayments(prev => [res.data, ...prev])
        toast.success("Payment created successfully")
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || "Failed to create payment.")
    } finally {
      setIsLoading(prev => ({ ...prev, add: false }))
      setIsAddOpen(false)
      setImagePreview(null)
    }
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    if (!formData.date || !formData.amount || !formData.paidTo) {
      toast.error("Please fill in all required fields.")
      return
    }

    setIsLoading(prev => ({ ...prev, edit: true }))

    try {
      const dateObj = formData.date
      const fd = new FormData()
      fd.append("date", dateObj.toISOString())
      fd.append("month", MONTHS[dateObj.getMonth()])
      fd.append("year", String(dateObj.getFullYear()))
      fd.append("amount", Number(formData.amount))
      fd.append("paidTo", formData.paidTo)
      fd.append("description", formData.description)
      if (formData.image) {
        fd.append("image", formData.image)
      }

      const selectedId = selectedPayment.id || selectedPayment._id;
      const res = await api.put(`/admin/payments/${selectedId}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      if (res.data) {
        setPayments(prev => prev.map(p => ((p.id || p._id) === selectedId) ? res.data : p))
        toast.success("Payment updated successfully")
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || "Failed to update payment.")
    } finally {
      setIsLoading(prev => ({ ...prev, edit: false }))
      setIsEditOpen(false)
      setImagePreview(null)
    }
  }

  const handleDelete = async () => {
    setIsLoading(prev => ({ ...prev, delete: true }))

    try {
      const selectedId = selectedPayment.id || selectedPayment._id;
      await api.delete(`/admin/accounts/payments/${selectedId}`)
      setPayments(prev => prev.filter(p => (p.id || p._id) !== selectedId))
      toast.success("Payment deleted successfully")
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || "Failed to delete payment.")
    } finally {
      setIsLoading(prev => ({ ...prev, delete: false }))
      setIsDeleteOpen(false)
    }
  }

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="flex h-full flex-col gap-6 w-full">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Accounts</h2>
        <p className="text-muted-foreground">Manage income, expenses, and payment records.</p>
      </div>

      <AccountsSummaryCards accountSummary={accountSummary} />

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-[1fr_320px] items-stretch">
        <AccountsTransactions transactions={transactions} isLoading={isLoading} />
        <AccountsPieChart 
          accountSummary={accountSummary} 
          pieChartData={pieChartData} 
          chartConfig={chartConfig} 
          currentMonthName={currentMonthName} 
        />
      </div>

      <div className="flex flex-col gap-4">
        <AccountsHeader
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          hasActiveFilters={hasActiveFilters}
          activeFilterCount={[filterDate, filterMonth, filterYear].filter(Boolean).length}
          onOpenAdd={handleOpenAdd}
        />

        {showFilters && (
          <AccountsFilters
            filterDate={filterDate}
            setFilterDate={setFilterDate}
            filterMonth={filterMonth}
            setFilterMonth={setFilterMonth}
            filterYear={filterYear}
            setFilterYear={setFilterYear}
            availableYears={availableYears}
            MONTHS={MONTHS}
            hasActiveFilters={hasActiveFilters}
            clearAllFilters={clearAllFilters}
          />
        )}

        <AccountsTable
          paymentTable={paymentTable}
          paymentColumns={paymentColumns}
          isLoading={isLoading}
          handleOpenAdd={handleOpenAdd}
          filteredPaymentsLength={filteredPayments.length}
        />
      </div>

      <AccountsDialogs
        isAddOpen={isAddOpen} setIsAddOpen={setIsAddOpen} handleAdd={handleAdd}
        isEditOpen={isEditOpen} setIsEditOpen={setIsEditOpen} handleEdit={handleEdit}
        isViewOpen={isViewOpen} setIsViewOpen={setIsViewOpen}
        isDeleteOpen={isDeleteOpen} setIsDeleteOpen={setIsDeleteOpen} handleDelete={handleDelete}
        formData={formData} setFormData={setFormData}
        isLoading={isLoading}
        selectedPayment={selectedPayment}
        imagePreview={imagePreview}
        imageSizeWarning={imageSizeWarning}
        handleImageChange={handleImageChange}
        clearImage={clearImage}
      />
    </div>
  )
}
