import { useState, useEffect,useContext } from "react"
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
import { MoreHorizontal, Eye, Edit, Trash2, Calendar as CalendarIcon, ArrowUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import EventsHeader from "@/components/admin/EventsHeader"
import EventsTable from "@/components/admin/EventsTable"
import EventsDialogs from "@/components/admin/EventsDialogs"
import { DashboardDataContext } from "@/context/DashboardContext"

export default function Events() {
  const { events: data, setEvents: setData, hasFetchedEvents, setHasFetchedEvents } = useContext(DashboardDataContext)
  const [globalFilter, setGlobalFilter] = useState("")
  const [sorting, setSorting] = useState([])
  
  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  
  // Selected Event state
  const [selectedEvent, setSelectedEvent] = useState(null)
  
  // Initial Form Data
  const defaultFormData = { title: "", category: "", date: null, description: "" }
  const [formData, setFormData] = useState(defaultFormData)
  
  // Loading states
  const [isLoading, setIsLoading] = useState({ fetch: true, add: false, edit: false, delete: false })

  // Fetch initial data
  useEffect(() => {
    if (!hasFetchedEvents) {
      fetchEvents()
    } else {
      setIsLoading(prev => ({ ...prev, fetch: false }))
    }
  }, [hasFetchedEvents])

  const fetchEvents = async () => {
    setIsLoading(prev => ({ ...prev, fetch: true }))
    try {
      const response = await api.get('/admin/events')
      if (response.data.content && Array.isArray(response.data.content)) {
        setData(response.data.content)
      } else {
        setData([])
      }
      setHasFetchedEvents(true)
    } catch (error) {
      console.error(error)
      toast.error("Failed to fetch events from backend. Make sure the server is running.")
    } finally {
      setIsLoading(prev => ({ ...prev, fetch: false }))
    }
  }

  const columns = [
    {
      accessorKey: "title",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="px-0 font-semibold"
          >
            Event Title
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
      cell: ({ row }) => (
        <div className="font-medium text-foreground">{row.original.title}</div>
      )
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => {
        const cat = row.original.category;
        let colorClass = "bg-primary/10 text-primary border-primary/20";
        if (cat === "STATIONARY") colorClass = "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200";
        else if (cat === "Meeting") colorClass = "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900 dark:text-amber-200";
        else if (cat === "Workshop") colorClass = "bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900 dark:text-pink-200";
        else if (cat === "Party") colorClass = "bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200";
        
        return (
          <Badge variant="outline" className={colorClass}>
            {cat || 'General'}
          </Badge>
        )
      }
    },
    {
      accessorKey: "date",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="px-0 font-semibold"
          >
            Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
      cell: ({ row }) => {
        const dateVal = row.original.date ? new Date(row.original.date) : null;
        return (
          <div className="flex items-center text-muted-foreground whitespace-nowrap">
            <CalendarIcon className="mr-2 h-3.5 w-3.5" />
            {dateVal ? format(dateVal, "MMM dd, yyyy") : "N/A"}
          </div>
        )
      }
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const eventItem = row.original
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
              <DropdownMenuItem onClick={() => handleOpenView(eventItem)} className="cursor-pointer">
                <Eye className="mr-2 h-4 w-4" /> View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenEdit(eventItem)} className="cursor-pointer">
                <Edit className="mr-2 h-4 w-4" /> Edit Event
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenDelete(eventItem)} className="cursor-pointer text-red-600 focus:text-red-500">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Event
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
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

  // Handlers
  const handleOpenAdd = () => {
    setFormData(defaultFormData)
    setIsAddOpen(true)
  }

  const handleOpenView = (eventItem) => {
    setSelectedEvent(eventItem)
    setIsViewOpen(true)
  }

  const handleOpenEdit = (eventItem) => {
    setSelectedEvent(eventItem)
    setFormData({ 
      title: eventItem.title || "", 
      category: eventItem.category || "", 
      date: eventItem.date ? new Date(eventItem.date) : null,
      description: eventItem.description || ""
    })
    setIsEditOpen(true)
  }

  const handleOpenDelete = (eventItem) => {
    setSelectedEvent(eventItem)
    setIsDeleteOpen(true)
  }

  // API Submission Handlers
  const handleAdd = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.date || !formData.category) {
      toast.error("Please fill in all required fields (Title, Date, Category).")
      return;
    }

    setIsLoading(prev => ({ ...prev, add: true }))
    
    try {
      const payload = {
        ...formData,
        date: format(formData.date, "yyyy-MM-dd"),
      }
      const res = await api.post('/admin/events', payload)
      if (res.data) {
        setData(prev => [res.data, ...prev])
        toast.success("Event created successfully")
      }
    } catch (error) {
      console.error(error)
      if (error.response?.data?.errors) {
        Object.values(error.response.data.errors).forEach(err => toast.error(err));
      } else {
        toast.error(error.response?.data?.message || "Failed to create event.")
      }
    } finally {
      setIsLoading(prev => ({ ...prev, add: false }))
      setIsAddOpen(false)
    }
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.date || !formData.category) {
      toast.error("Please fill in all required fields (Title, Date, Category).")
      return;
    }

    setIsLoading(prev => ({ ...prev, edit: true }))
    
    try {
      const payload = {
        ...formData,
        date: format(formData.date, "yyyy-MM-dd"),
      }
      const selectedId = selectedEvent.id || selectedEvent._id;
      const res = await api.patch(`/admin/events/${selectedId}`, payload)
      if (res.data) {
        setData(prev => prev.map(ev => ((ev.id || ev._id) === selectedId) ? res.data : ev))
        toast.success("Event updated successfully")
      }
    } catch (error) {
      console.error(error)
      if (error.response?.data?.errors) {
        Object.values(error.response.data.errors).forEach(err => toast.error(err));
      } else {
        toast.error(error.response?.data?.message || "Failed to update event.")
      }
    } finally {
      setIsLoading(prev => ({ ...prev, edit: false }))
      setIsEditOpen(false)
    }
  }

  const handleDelete = async () => {
    setIsLoading(prev => ({ ...prev, delete: true }))
    
    try {
      const selectedId = selectedEvent.id || selectedEvent._id;
      await api.delete(`/admin/events/${selectedId}`)
      setData(prev => prev.filter(ev => (ev.id || ev._id) !== selectedId))
      toast.success("Event deleted successfully");
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || "Failed to delete event.")
    } finally {
      setIsLoading(prev => ({ ...prev, delete: false }))
      setIsDeleteOpen(false)
    }
  }

  return (
    <div className="flex h-full flex-col gap-6 w-full">
      <EventsHeader 
        globalFilter={globalFilter} 
        setGlobalFilter={setGlobalFilter} 
        handleOpenAdd={handleOpenAdd} 
      />

      <EventsTable 
        isLoading={isLoading} 
        table={table} 
        columns={columns} 
      />

      <EventsDialogs
        isAddOpen={isAddOpen} setIsAddOpen={setIsAddOpen} handleAdd={handleAdd}
        isEditOpen={isEditOpen} setIsEditOpen={setIsEditOpen} handleEdit={handleEdit}
        isViewOpen={isViewOpen} setIsViewOpen={setIsViewOpen}
        isDeleteOpen={isDeleteOpen} setIsDeleteOpen={setIsDeleteOpen} handleDelete={handleDelete}
        formData={formData} setFormData={setFormData}
        isLoading={isLoading} selectedEvent={selectedEvent}
      />
    </div>
  )
}
